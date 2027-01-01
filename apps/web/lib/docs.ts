import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked, type Token, type Tokens } from "marked";

// The sidebar, and the full list of pages. Each slug is a file in content/docs.
export const docsNav = [
  {
    title: "Getting started",
    pages: [
      { slug: "guide/introduction", title: "Introduction" },
      { slug: "guide/installation", title: "Installation" },
      { slug: "guide/backend-setup", title: "Backend setup" },
      { slug: "guide/s3-cors-policy", title: "S3 CORS policy" },
      { slug: "guide/frontend-setup", title: "Frontend setup" },
    ],
  },
  {
    title: "Guides",
    pages: [
      { slug: "guide/security", title: "Authentication & security" },
      { slug: "guide/error-handling", title: "Error handling" },
      { slug: "guide/react-example", title: "React example" },
    ],
  },
  {
    title: "API reference",
    pages: [
      { slug: "reference/api-frontend", title: "Frontend: snapbuckit" },
      { slug: "reference/api-backend", title: "Backend: snapbuckit/server" },
    ],
  },
  {
    title: "Help",
    pages: [
      { slug: "guide/troubleshooting", title: "Troubleshooting" },
      { slug: "guide/faq", title: "FAQ & roadmap" },
    ],
  },
];

export const docsPages = docsNav.flatMap((group) => group.pages);

export type Container = Tokens.Generic & {
  type: "container";
  kind: string;
  title: string;
  tokens: Token[];
};

// Adds `::: warning Title` blocks to standard Markdown.
const markdown = new Marked({
  extensions: [
    {
      name: "container",
      level: "block",
      start: (src) => src.match(/^:::/m)?.index,
      tokenizer(src) {
        const match = /^::: *([\w-]+) *([^\n]*)\n([\s\S]*?)\n:::(?:\n|$)/.exec(src);
        if (!match) return;
        return {
          type: "container",
          raw: match[0],
          kind: match[1],
          title: match[2].trim(),
          tokens: this.lexer.blockTokens(match[3], []),
        };
      },
    },
  ],
});

/** Splits `Title {#custom-id}` and falls back to an id made from the text. */
export function parseHeading(text: string) {
  const custom = /\s*\{#([\w-]+)\}\s*$/.exec(text);
  const label = (custom ? text.slice(0, custom.index) : text).replace(/`/g, "");
  const id =
    custom?.[1] ??
    label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .replace(/^(\d)/, "_$1");
  return { id, label };
}

export function getDoc(slug: string) {
  const index = docsPages.findIndex((page) => page.slug === slug);
  if (index === -1) return null;

  const source = readFileSync(
    join(process.cwd(), "content/docs", `${slug}.md`),
    "utf8",
  );
  const tokens: Token[] = markdown.lexer(source);
  const headings = tokens.filter((t): t is Tokens.Heading => t.type === "heading");
  const intro = tokens.find((t): t is Tokens.Paragraph => t.type === "paragraph");

  return {
    tokens,
    title: headings[0].text,
    description: intro?.text.replace(/[`*]/g, "") ?? "",
    toc: headings
      .filter((h) => h.depth === 2 || h.depth === 3)
      .map((h) => ({ depth: h.depth, ...parseHeading(h.text) })),
    previous: docsPages[index - 1],
    next: docsPages[index + 1],
  };
}

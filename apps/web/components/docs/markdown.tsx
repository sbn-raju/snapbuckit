import { Fragment } from "react";
import Link from "next/link";
import {
  IconAlertTriangle,
  IconBulb,
  IconInfoCircle,
  IconShieldExclamation,
} from "@tabler/icons-react";
import type { Token, Tokens } from "marked";

import { UploadFlow } from "@/components/docs/upload-flow";
import { CopyButton } from "@/components/site/copy-button";
import { Highlight } from "@/components/site/highlight";
import { CodeBlock } from "@/components/ui/code-block";
import { parseHeading, type Container } from "@/lib/docs";
import { cn } from "@/lib/utils";

const callouts = {
  info: { icon: IconInfoCircle, className: "border-slate-300 bg-muted", color: "text-slate-600" },
  tip: { icon: IconBulb, className: "border-primary/30 bg-primary/5", color: "text-primary" },
  warning: { icon: IconAlertTriangle, className: "border-amber-300 bg-amber-50", color: "text-amber-700" },
  danger: { icon: IconShieldExclamation, className: "border-red-300 bg-red-50", color: "text-red-700" },
};

/** Turns a relative Markdown link such as `./security` into a site path. */
function resolveHref(href: string, slug: string) {
  if (/^https?:/.test(href) || href.startsWith("#")) return href;
  const url = new URL(href, `http://docs/docs/${slug}`);
  return url.pathname + url.hash;
}

function Inline({ tokens = [], slug }: { tokens?: Token[]; slug: string }) {
  return tokens.map((token, index) => {
    switch (token.type) {
      case "strong":
        return (
          <strong key={index} className="font-semibold text-foreground">
            <Inline tokens={token.tokens} slug={slug} />
          </strong>
        );
      case "em":
        return (
          <em key={index}>
            <Inline tokens={token.tokens} slug={slug} />
          </em>
        );
      case "codespan":
        return (
          <code
            key={index}
            className="rounded bg-slate-200/60 px-1.5 py-0.5 font-mono text-[0.86em] break-words text-foreground"
          >
            {token.text}
          </code>
        );
      case "link":
        return (
          <Link
            key={index}
            href={resolveHref(token.href, slug)}
            className="font-medium text-primary underline underline-offset-4 hover:text-foreground"
          >
            <Inline tokens={token.tokens} slug={slug} />
          </Link>
        );
      case "br":
        return <br key={index} />;
      case "text":
      case "escape":
        return token.type === "text" && token.tokens ? (
          <Inline key={index} tokens={token.tokens} slug={slug} />
        ) : (
          <Fragment key={index}>{token.text}</Fragment>
        );
      default:
        throw new Error(`Unsupported Markdown in ${slug}: ${token.type}`);
    }
  });
}

function Code({ token }: { token: Tokens.Code }) {
  return (
    <div className="relative my-5 rounded-lg bg-ink text-slate-200">
      <pre
        tabIndex={0}
        className="overflow-x-auto rounded-lg px-5 py-4 pr-24 font-mono text-[13px] leading-6 focus-visible:outline-2 focus-visible:outline-primary"
      >
        <code>
          <Highlight code={token.text} />
        </code>
      </pre>
      <CopyButton
        value={token.text}
        label="Copy code"
        className="absolute top-1.5 right-1.5 bg-ink"
      />
    </div>
  );
}

function Block({ token, slug }: { token: Token; slug: string }) {
  switch (token.type) {
    case "space":
      return null;
    case "heading": {
      const { depth, tokens, text } = token as Tokens.Heading;
      if (depth === 1) {
        return (
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
            <Inline tokens={tokens} slug={slug} />
          </h1>
        );
      }
      const { id } = parseHeading(text);
      // Drop a trailing {#custom-id} from the visible heading.
      const visible = tokens.map((t) =>
        t.type === "text"
          ? { ...t, text: t.text.replace(/\s*\{#[\w-]+\}\s*$/, "") }
          : t,
      );
      const Tag = depth === 2 ? "h2" : "h3";
      return (
        <Tag
          id={id}
          className={cn(
            "font-semibold tracking-[-0.02em] [&_code]:bg-transparent [&_code]:p-0",
            depth === 2 ? "mt-14 mb-4 text-2xl" : "mt-9 mb-3 text-lg",
          )}
        >
          <a href={`#${id}`} className="group">
            <Inline tokens={visible} slug={slug} />
            <span
              aria-hidden
              className="ml-2 font-normal text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              #
            </span>
          </a>
        </Tag>
      );
    }
    case "paragraph":
      return (
        <p className="my-4 leading-7 text-slate-600">
          <Inline tokens={token.tokens} slug={slug} />
        </p>
      );
    case "text":
      return <Inline tokens={token.tokens ?? [token]} slug={slug} />;
    case "list": {
      const { ordered, items } = token as Tokens.List;
      const Tag = ordered ? "ol" : "ul";
      return (
        <Tag
          className={cn(
            "my-4 space-y-2 pl-5 leading-7 text-slate-600 marker:text-primary",
            ordered ? "list-decimal" : "list-disc",
          )}
        >
          {items.map((item, index) => (
            <li key={index} className="pl-1">
              <Blocks tokens={item.tokens} slug={slug} />
            </li>
          ))}
        </Tag>
      );
    }
    case "table": {
      const { header, rows } = token as Tokens.Table;
      return (
        <div
          tabIndex={0}
          role="region"
          aria-label="Table"
          className="my-5 overflow-x-auto focus-visible:outline-2 focus-visible:outline-primary"
        >
          <table className="w-full text-left text-[15px] leading-6">
            <thead>
              <tr className="border-b border-slate-300">
                {header.map((cell, index) => (
                  <th key={index} scope="col" className="py-2.5 pr-5 font-medium whitespace-nowrap">
                    <Inline tokens={cell.tokens} slug={slug} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r} className="border-b align-top">
                  {row.map((cell, index) => (
                    <td key={index} className="py-3 pr-5 text-slate-600 last:min-w-56">
                      <Inline tokens={cell.tokens} slug={slug} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "code":
      return <Code token={token as Tokens.Code} />;
    case "container": {
      const { kind, title, tokens } = token as Container;
      if (kind === "code-group") {
        return (
          <CodeBlock
            label="Package manager"
            className="my-5 rounded-lg shadow-none"
            panelsClassName="h-auto"
            tabs={tokens
              .filter((t): t is Tokens.Code => t.type === "code")
              .map((t) => ({
                name: /\[(.+)\]/.exec(t.lang ?? "")?.[1] ?? "Code",
                code: t.text,
              }))}
          />
        );
      }
      const style = callouts[kind as keyof typeof callouts];
      if (!style) throw new Error(`Unknown container in ${slug}: ${kind}`);
      return (
        <aside className={cn("my-6 flex gap-3 rounded-lg border px-4 py-3.5", style.className)}>
          <style.icon aria-hidden className={cn("mt-0.5 size-5 shrink-0", style.color)} />
          <div className="min-w-0 [&>p:last-child]:mb-0 [&>p:not(:first-child)]:mt-1 [&>p:not(:first-child)]:text-slate-700">
            <p className="font-medium">{title}</p>
            <Blocks tokens={tokens} slug={slug} />
          </div>
        </aside>
      );
    }
    case "html":
      if (token.text.trim() === "<UploadFlow />") return <UploadFlow />;
  }
  // Fail the build instead of silently dropping content.
  throw new Error(`Unsupported Markdown in ${slug}: ${token.type}`);
}

function Blocks({ tokens, slug }: { tokens: Token[]; slug: string }) {
  return tokens.map((token, index) => (
    <Block key={index} token={token} slug={slug} />
  ));
}

export function Markdown({ tokens, slug }: { tokens: Token[]; slug: string }) {
  return <Blocks tokens={tokens} slug={slug} />;
}

import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowLeft, IconArrowRight, IconChevronDown } from "@tabler/icons-react";

import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { Markdown } from "@/components/docs/markdown";
import { ScrollToHash } from "@/components/docs/scroll-to-hash";
import { docsPages, getDoc } from "@/lib/docs";
import { cn } from "@/lib/utils";

// Fully static pages. This also lets unknown URLs return a real 404 status.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return docsPages.map((page) => ({ slug: page.slug.split("/") }));
}

export async function generateMetadata({
  params,
}: PageProps<"/docs/[...slug]">): Promise<Metadata> {
  const slug = (await params).slug.join("/");
  const doc = getDoc(slug);
  if (!doc) return {};
  const title = `${doc.title} | Snapbuckit docs`;
  const { description } = doc;
  return {
    title,
    description,
    alternates: { canonical: `/docs/${slug}` },
    openGraph: {
      type: "article",
      url: `/docs/${slug}`,
      siteName: "Snapbuckit",
      title,
      description,
      images: "/opengraph-image.png",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: "/opengraph-image.png",
    },
  };
}

type Params = PageProps<"/docs/[...slug]">["params"];

async function readDoc(params: Params) {
  const slug = (await params).slug.join("/");
  const doc = getDoc(slug);
  if (!doc) notFound();
  return { slug, doc };
}

async function CurrentSidebar({ params }: { params: Params }) {
  const { slug } = await readDoc(params);
  return <DocsSidebar current={slug} />;
}

function MobileMenu({ current }: { current?: string }) {
  return (
    <details
      key={current}
      className="group mt-6 rounded-lg border bg-white lg:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
        All documentation pages
        <IconChevronDown
          aria-hidden
          className="size-4 transition-transform group-open:rotate-180"
        />
      </summary>
      <nav aria-label="Documentation, mobile" className="border-t p-4">
        <DocsSidebar current={current} />
      </nav>
    </details>
  );
}

async function CurrentMobileMenu({ params }: { params: Params }) {
  const { slug } = await readDoc(params);
  return <MobileMenu current={slug} />;
}

function ArticleSkeleton() {
  return (
    <div role="status" className="min-h-dvh animate-pulse">
      <span className="sr-only">Loading page</span>
      <div className="h-10 w-3/5 rounded-md bg-slate-200 sm:h-12" />
      <div className="mt-6 h-4 w-full rounded bg-slate-200/70" />
      <div className="mt-3 h-4 w-4/5 rounded bg-slate-200/70" />
      <div className="mt-16 h-7 w-2/5 rounded-md bg-slate-200" />
      <div className="mt-6 h-4 w-full rounded bg-slate-200/70" />
      <div className="mt-3 h-4 w-11/12 rounded bg-slate-200/70" />
      <div className="mt-7 h-48 rounded-lg bg-slate-200/70" />
    </div>
  );
}

async function DocArticle({ params }: { params: Params }) {
  const { slug, doc } = await readDoc(params);
  return (
    <>
      <article>
        <Markdown tokens={doc.tokens} slug={slug} />
      </article>
      <ScrollToHash />

      <nav
        aria-label="Previous and next pages"
        className="mt-16 flex flex-wrap justify-between gap-6 border-t pt-6"
      >
        {[
          { page: doc.previous, label: "Previous", Icon: IconArrowLeft },
          { page: doc.next, label: "Next", Icon: IconArrowRight },
        ].map(
          ({ page, label, Icon }) =>
            page && (
              <Link
                key={label}
                href={`/docs/${page.slug}`}
                className={cn(
                  "group focus-visible:outline-2 focus-visible:outline-primary",
                  label === "Next" && "ml-auto text-right",
                )}
              >
                <span className="text-sm text-muted-foreground">{label}</span>
                <span
                  className={cn(
                    "mt-0.5 flex items-center gap-2 font-medium transition-colors group-hover:text-primary",
                    label === "Next" && "flex-row-reverse",
                  )}
                >
                  <Icon aria-hidden className="size-4" />
                  {page.title}
                </span>
              </Link>
            ),
        )}
      </nav>
    </>
  );
}

async function TableOfContents({ params }: { params: Params }) {
  const { doc } = await readDoc(params);
  if (doc.toc.length < 2) return null;
  return (
    <nav
      aria-label="On this page"
      className="sticky top-16 hidden max-h-[calc(100dvh-4rem)] self-start overflow-y-auto py-12 xl:block"
    >
      <p className="text-sm font-semibold">On this page</p>
      <ul className="mt-2 space-y-1">
        {doc.toc.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                "block py-1 text-sm leading-5 text-slate-600 transition-colors hover:text-primary",
                item.depth === 3 && "pl-3",
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function DocPage({ params }: PageProps<"/docs/[...slug]">) {
  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 content-start px-5 sm:px-8 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[13.5rem_minmax(0,1fr)_11rem]">
      <nav
        aria-label="Documentation"
        className="sticky top-16 hidden max-h-[calc(100dvh-4rem)] self-start overflow-y-auto py-12 lg:block"
      >
        <Suspense fallback={<DocsSidebar />}>
          <CurrentSidebar params={params} />
        </Suspense>
      </nav>

      <Suspense fallback={<MobileMenu />}>
        <CurrentMobileMenu params={params} />
      </Suspense>

      <main id="main" className="min-w-0 pt-10 pb-20 lg:pt-12">
        <Suspense fallback={<ArticleSkeleton />}>
          <DocArticle params={params} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <TableOfContents params={params} />
      </Suspense>
    </div>
  );
}

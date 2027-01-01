import Link from "next/link";

import { docsNav } from "@/lib/docs";
import { cn } from "@/lib/utils";

export function DocsSidebar({ current }: { current?: string }) {
  return (
    <ul className="space-y-7">
      {docsNav.map((group) => (
        <li key={group.title}>
          <p className="text-sm font-semibold">{group.title}</p>
          <ul className="mt-2 border-l">
            {group.pages.map((page) => (
              <li key={page.slug}>
                <Link
                  href={`/docs/${page.slug}`}
                  aria-current={page.slug === current ? "page" : undefined}
                  className={cn(
                    "-ml-px block border-l py-1.5 pl-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary",
                    page.slug === current
                      ? "border-primary font-medium text-primary"
                      : "border-transparent text-slate-600 hover:border-slate-400 hover:text-foreground",
                  )}
                >
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

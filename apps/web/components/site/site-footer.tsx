import Link from "next/link";

import { Logo } from "@/components/site/logo";
import { container } from "@/components/site/section";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

const footerLinks = [
  ["GitHub", links.github],
  ["Documentation", links.docs],
  ["snapbuckit on npm", links.npm],
  ["MIT License", links.license],
];

export function SiteFooter() {
  return (
    <footer className="py-12">
      <div
        className={cn(
          container,
          "flex flex-col gap-8 md:flex-row md:items-start md:justify-between",
        )}
      >
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-600">
            Open-source npm package for uploading files from the browser
            straight to Amazon S3.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-x-10 gap-y-1 text-sm sm:grid-cols-2">
            {footerLinks.map(([label, href]) => (
              <li key={label}>
                <Link
                  href={href}
                  className="inline-block py-1.5 text-slate-600 underline-offset-4 hover:text-foreground hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

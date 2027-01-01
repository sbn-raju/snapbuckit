"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { IconBrandGithub, IconMenu2, IconX } from "@tabler/icons-react";

import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

const items = [
  { label: "Features", href: "/#features" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Installation", href: "/#installation" },
  { label: "Documentation", href: links.docs },
  { label: "GitHub", href: links.github },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Snapbuckit home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="group relative block px-3 py-2 text-sm text-slate-600 transition-colors hover:text-foreground"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={links.github}
            aria-label="Snapbuckit on GitHub"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "hidden size-10 sm:inline-flex [&_svg]:size-5",
            )}
          >
            <IconBrandGithub aria-hidden />
          </a>
          <Link href="/#installation" className={cn(buttonVariants(), "h-10 px-4")}>
            Get Started
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "size-10 cursor-pointer lg:hidden [&_svg]:size-5",
            )}
          >
            {open ? <IconX aria-hidden /> : <IconMenu2 aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b bg-background px-5 pb-5 shadow-lg shadow-slate-900/5 sm:px-8 lg:hidden"
      >
        <ul className="divide-y">
          {items.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3.5 text-base font-medium"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

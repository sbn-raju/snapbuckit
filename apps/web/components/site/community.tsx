import { IconArrowUpRight, IconGitPullRequest } from "@tabler/icons-react";

import { container, SectionHeading } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

const resources = [
  ["Browse the repository", "The package and the docs live in one repo.", links.github],
  ["Read the contribution guide", "How to fork, branch and send a change.", links.contributing],
  ["Report an issue", "Bugs, questions and feature requests.", links.issues],
  ["Read the MIT License", "Use it, change it and ship it.", links.license],
];

export function Community() {
  return (
    <section aria-labelledby="community-title" className="border-t bg-white py-20 sm:py-28">
      <div className={container}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <SectionHeading
              id="community-title"
              title="Built in the open. Improved together."
            >
              Snapbuckit is a small codebase you can read in one sitting. Fixes,
              docs and ideas are all welcome.
            </SectionHeading>
            <pre className="mt-8 overflow-x-auto rounded-lg border bg-muted px-5 py-4 font-mono text-[13px] leading-7 text-slate-600">
              <code>
                {"git clone https://github.com/sbn-raju/snapbuckit\n"}
                {"git checkout -b feature/your-idea\n"}
                {'git commit -m "Describe your change"\n'}
                {"git push origin feature/your-idea"}
              </code>
            </pre>
            <a
              href={links.pulls}
              className={cn(
                buttonVariants(),
                "mt-6 h-12 gap-2 bg-foreground px-5 text-[15px] hover:bg-slate-700",
              )}
            >
              <IconGitPullRequest aria-hidden />
              Open a pull request
            </a>
          </div>
          <ul className="self-end border-t">
            {resources.map(([name, detail, href]) => (
              <li key={name} className="border-b">
                <a
                  href={href}
                  className="group flex items-center justify-between gap-6 py-5 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span>
                    <span className="block text-lg font-medium tracking-[-0.01em] transition-colors group-hover:text-primary">
                      {name}
                    </span>
                    <span className="mt-0.5 block text-[15px] text-slate-600">
                      {detail}
                    </span>
                  </span>
                  <IconArrowUpRight
                    aria-hidden
                    className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

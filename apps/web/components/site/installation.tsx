import { IconArrowUpRight } from "@tabler/icons-react";

import { CopyButton } from "@/components/site/copy-button";
import { container, SectionHeading } from "@/components/site/section";
import { links } from "@/lib/site";

const entryPoints = [
  {
    where: "In your frontend",
    name: "snapbuckit",
    description:
      "Requests the signed URL, uploads the file to S3, reports progress and returns the asset URL.",
    exports: "init, uploadFile",
  },
  {
    where: "In your backend",
    name: "snapbuckit/server",
    description:
      "An Express router that signs S3 upload URLs with your AWS credentials.",
    exports: "createUploadRouter",
  },
];

export function Installation() {
  return (
    <section
      id="installation"
      aria-labelledby="installation-title"
      className="border-t bg-white pt-20 pb-16 sm:pt-28"
    >
      <div className={container}>
        <SectionHeading
          id="installation-title"
          title="One package. Browser and server."
        />
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x">
          {entryPoints.map((entry) => (
            <article
              key={entry.name}
              className="flex min-w-0 flex-col md:first:pr-10 md:last:pl-10"
            >
              <p className="text-sm text-muted-foreground">{entry.where}</p>
              <h3 className="mt-1 font-mono text-xl font-medium tracking-tight sm:text-2xl">
                {entry.name}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">{entry.description}</p>
              <p className="mt-3 mb-6 text-sm text-slate-600">
                Exports <code className="font-mono text-foreground">{entry.exports}</code>
              </p>
              <div className="mt-auto flex items-center justify-between gap-2 rounded-lg bg-ink py-2 pr-2 pl-4">
                <code className="overflow-x-auto font-mono text-xs whitespace-nowrap text-slate-200 sm:text-sm">
                  <span className="text-slate-400 select-none max-sm:hidden">$ </span>
                  <span className="text-[#e8d9a0]">npm</span> install{" "}
                  <span className="text-[#a5e3c3]">snapbuckit</span>
                </code>
                <CopyButton
                  value="npm install snapbuckit"
                  label={`Copy the install command (${entry.where.toLowerCase()})`}
                />
              </div>
            </article>
          ))}
        </div>
        <a
          href={links.npm}
          className="mt-8 inline-flex items-center gap-1 py-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          View snapbuckit on npm
          <IconArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}

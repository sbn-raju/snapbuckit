import Link from "next/link";
import { IconKey, IconLink } from "@tabler/icons-react";

import { Highlight } from "@/components/site/highlight";
import { container, SectionHeading } from "@/components/site/section";
import { links } from "@/lib/site";

const facts = [
  ["Backend-only credentials", "Your AWS keys are read on the server and never sent to the client."],
  ["No secrets in the bundle", "The browser client has no AWS SDK and no AWS settings."],
  ["Short-lived URLs", "Each pre-signed PUT URL expires after 60 seconds."],
  ["Restricted upload targets", "A URL can write to one object key, and nothing else in the bucket."],
  ["Direct uploads", "Large files stream to S3, not through your application server."],
];

const middleware = `app.use("/api/upload", requireUser, createUploadRouter(config));`;

export function Security() {
  return (
    <section aria-labelledby="security-title" className="border-t py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          id="security-title"
          title="Your credentials stay where they belong."
        />

        <div className="mt-12 grid overflow-hidden rounded-xl bg-ink text-slate-200 md:grid-cols-[1.25fr_auto_1fr]">
          <div className="min-w-0 p-6 pb-9 sm:p-9 md:pr-20">
            <p className="flex items-center gap-2 font-medium text-white">
              <IconKey className="size-5 text-[#f3c78b]" aria-hidden />
              Your server
            </p>
            <dl className="mt-6 space-y-4 font-mono text-[13px]">
              {["AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY"].map((name) => (
                <div key={name}>
                  <dt className="text-slate-400">{name}</dt>
                  <dd className="mt-1.5 rounded-md border border-ink-line bg-ink-raised px-3 py-2.5 tracking-[0.2em] text-[#f3c78b]">
                    <span aria-hidden>••••••••••••••••</span>
                    <span className="sr-only">Hidden</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            aria-hidden
            className="relative mx-6 border-t-2 border-dashed border-slate-500 md:mx-0 md:my-8 md:border-t-0 md:border-l-2"
          >
            <span className="absolute top-1/2 left-1/2 -translate-1/2 bg-ink px-3 py-2 text-xs whitespace-nowrap text-slate-300">
              Keys stop here
            </span>
          </div>

          <div className="min-w-0 p-6 pt-9 sm:p-9 md:pl-16">
            <p className="flex items-center gap-2 font-medium text-white">
              <IconLink className="size-5 text-brand-light" aria-hidden />
              The browser
            </p>
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 font-mono text-[13px]">
              {[
                ["method", "PUT"],
                ["key", "avatars/1716911681000-me.png"],
                ["expires", "60 seconds"],
                ["AWS keys", "none"],
              ].map(([term, value]) => (
                <div key={term} className="contents">
                  <dt className="text-slate-400">{term}</dt>
                  <dd className="min-w-0 break-all text-brand-light">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([term, detail]) => (
            <div key={term}>
              <dt className="font-medium">{term}</dt>
              <dd className="mt-1.5 text-[15px] leading-6 text-slate-600">
                {detail}
              </dd>
            </div>
          ))}
          <div>
            <dt className="font-medium text-primary">Your part: who may upload</dt>
            <dd className="mt-1.5 text-[15px] leading-6 text-slate-600">
              The router does not check who is calling. Put your own
              authentication in front of it.{" "}
              <Link
                href={links.docsSecurity}
                className="text-primary underline underline-offset-4"
              >
                See how
              </Link>
            </dd>
          </div>
        </dl>
        <pre className="mt-8 overflow-x-auto rounded-lg bg-ink px-5 py-4 font-mono text-[13px] leading-6 text-slate-200">
          <code>
            <Highlight code={middleware} />
          </code>
        </pre>
      </div>
    </section>
  );
}

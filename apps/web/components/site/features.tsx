import {
  IconBrandTypescript,
  IconCloudUpload,
  IconFolder,
  IconPackage,
  IconProgress,
  IconShieldLock,
} from "@tabler/icons-react";

import { FolderDemo, ProgressDemo } from "@/components/site/feature-demos";
import { Highlight } from "@/components/site/highlight";
import { container, SectionHeading } from "@/components/site/section";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { cn } from "@/lib/utils";

const card = "min-w-0 space-y-0 gap-7 p-6 hover:shadow-none hover:border-slate-300";

function Title({ children, light }: { children: string; light?: boolean }) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold tracking-[-0.015em]",
        light ? "text-white" : "text-foreground",
      )}
    >
      {children}
    </h3>
  );
}

function Text({ children, light }: { children: string; light?: boolean }) {
  return (
    <p
      className={cn(
        "max-w-[46ch] text-sm leading-6",
        light ? "text-white/90" : "text-slate-600",
      )}
    >
      {children}
    </p>
  );
}

function DirectPath() {
  return (
    <svg
      viewBox="0 0 420 170"
      className="mx-auto h-auto w-full max-w-xl flex-1"
      role="img"
      aria-label="A file travels from the browser straight to S3, passing under your server"
    >
      <rect x="150" y="6" width="120" height="48" rx="7" className="fill-white stroke-slate-300" strokeDasharray="5 5" />
      <text x="210" y="35" textAnchor="middle" className="fill-slate-600 text-[14px]">Your server</text>
      <path d="M 96 108 H 324" className="stroke-primary/15" strokeWidth="9" />
      <path d="M 96 108 H 324" className="flow-fast stroke-primary" strokeWidth="9" strokeDasharray="20 28" />
      <rect x="2" y="74" width="100" height="68" rx="9" className="fill-white stroke-slate-300" />
      <text x="52" y="113" textAnchor="middle" className="fill-foreground text-[15px] font-medium">Browser</text>
      <rect x="318" y="74" width="100" height="68" rx="9" className="fill-primary" />
      <text x="368" y="113" textAnchor="middle" className="fill-white text-[15px] font-medium">S3</text>
      <text x="210" y="140" textAnchor="middle" className="fill-slate-600 font-mono text-[13px]">PUT photo.jpg</text>
    </svg>
  );
}

const types = `interface UploadFileOptions {
  file: File;
  folder?: string;
  onProgress?: (
    progress: number
  ) => void;
}

uploadFile(options)
// Promise<string>`;

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          id="features-title"
          title={
            <>
              Everything you need.
              <br />
              Nothing you don&apos;t.
            </>
          }
        />

        <BentoGrid className="mt-12 max-w-none md:auto-rows-auto md:grid-cols-12">
          <BentoGridItem
            className={cn(card, "bg-muted md:col-span-7")}
            header={<DirectPath />}
            icon={<IconCloudUpload className="size-5 text-primary" aria-hidden />}
            title={<Title>Direct-to-S3 uploads</Title>}
            description={
              <Text>
                Files go from the browser to your bucket, so they never use your
                server&apos;s memory or bandwidth.
              </Text>
            }
          />
          <BentoGridItem
            className={cn(card, "border-primary bg-primary text-white hover:border-primary md:col-span-5")}
            header={<ProgressDemo />}
            icon={<IconProgress className="size-5 text-white" aria-hidden />}
            title={<Title light>Real-time progress</Title>}
            description={
              <Text light>
                Drag the slider. Your callback gets a whole number from 0 to 100
                as bytes leave the browser.
              </Text>
            }
          />
          <BentoGridItem
            className={cn(card, "border-ink bg-ink hover:border-ink md:col-span-5")}
            header={
              <pre className="flex-1 overflow-x-auto font-mono text-[13px] leading-6 text-slate-200">
                <code>
                  <Highlight code={types} />
                </code>
              </pre>
            }
            icon={<IconBrandTypescript className="size-5 text-brand-light" aria-hidden />}
            title={<Title light>TypeScript ready</Title>}
            description={
              <Text light>
                Client and server both ship type definitions, plus ES module and
                CommonJS builds.
              </Text>
            }
          />
          <BentoGridItem
            className={cn(card, "md:col-span-7")}
            header={
              <div className="flex flex-1 flex-col font-mono text-[13px] sm:flex-row sm:items-stretch">
                <div className="flex-1 rounded-lg border border-slate-300 bg-muted p-5">
                  <p className="font-sans text-sm font-medium">Backend</p>
                  <p className="mt-4 text-slate-600">AWS_ACCESS_KEY_ID</p>
                  <p className="mt-1.5 text-slate-600">AWS_SECRET_ACCESS_KEY</p>
                </div>
                <div className="mx-auto h-8 border-l-2 border-dashed border-primary sm:my-auto sm:h-0 sm:w-10 sm:border-t-2 sm:border-l-0" />
                <div className="rounded-lg border border-slate-300 p-5 sm:w-40">
                  <p className="font-sans text-sm font-medium">Browser</p>
                  <p className="mt-4 text-primary">uploadUrl</p>
                  <p className="mt-1.5 text-slate-600">60 seconds</p>
                </div>
              </div>
            }
            icon={<IconShieldLock className="size-5 text-primary" aria-hidden />}
            title={<Title>Secure by design</Title>}
            description={
              <Text>
                AWS keys stay on your server. The browser only gets a URL that
                expires after 60 seconds.
              </Text>
            }
          />
          <BentoGridItem
            className={cn(card, "md:col-span-6")}
            header={<FolderDemo />}
            icon={<IconFolder className="size-5 text-primary" aria-hidden />}
            title={<Title>Folder organization</Title>}
            description={
              <Text>
                Pass a folder to group files. Timestamps keep names from
                clashing.
              </Text>
            }
          />
          <BentoGridItem
            className={cn(card, "md:col-span-6")}
            header={
              <dl className="grid flex-1 content-start gap-3 font-mono text-[13px]">
                <div>
                  <dt className="font-medium">snapbuckit</dt>
                  <dd className="mt-0.5 text-slate-600">no dependencies</dd>
                </div>
                <div className="border-t pt-3">
                  <dt className="font-medium">snapbuckit/server</dt>
                  <dd className="mt-0.5 leading-5 text-slate-600">
                    @aws-sdk/client-s3
                    <br />
                    @aws-sdk/s3-request-presigner
                    <br />
                    express
                  </dd>
                </div>
              </dl>
            }
            icon={<IconPackage className="size-5 text-primary" aria-hidden />}
            title={<Title>Zero AWS SDK on the frontend</Title>}
            description={
              <Text>Only the server entry point loads the AWS packages.</Text>
            }
          />
        </BentoGrid>
      </div>
    </section>
  );
}

import { FaqList } from "@/components/site/faq-list";
import { container, SectionHeading } from "@/components/site/section";
import { links } from "@/lib/site";

const items = [
  {
    question: "What is Snapbuckit?",
    answer: (
      <p>
        One npm package for uploading files from the browser to Amazon S3.{" "}
        <code>snapbuckit/server</code> is an Express router that signs upload
        URLs. <code>snapbuckit</code> runs in the browser: it requests a URL,
        uploads the file and returns its address.
      </p>
    ),
  },
  {
    question: "Why not implement pre-signed URLs manually?",
    answer: (
      <p>
        You can, and Snapbuckit uses the same mechanism. It saves you writing
        and maintaining the signing endpoint, the upload request, the progress
        math and the error handling.
      </p>
    ),
  },
  {
    question: "Does Snapbuckit support Next.js?",
    answer: (
      <p>
        The browser client works in client components. The server part is
        an Express router, so it needs an Express server alongside your Next.js
        app. It can&apos;t be used directly as an App Router route handler.
      </p>
    ),
  },
  {
    question: "Does it support TypeScript?",
    answer: (
      <p>
        Yes. It is written in TypeScript and ships type definitions,
        with ES module and CommonJS builds.
      </p>
    ),
  },
  {
    question: "Are credentials exposed to the frontend?",
    answer: (
      <p>
        No. Your AWS keys stay in your backend environment. The browser receives
        a signed URL for one object key, which expires after 60 seconds.
      </p>
    ),
  },
  {
    question: "Can I upload to specific folders?",
    answer: (
      <p>
        Yes. Pass <code>folder</code> to <code>uploadFile()</code>. The file is
        stored as <code>folder/timestamp-filename</code>, so files with the same
        name don&apos;t overwrite each other.
      </p>
    ),
  },
  {
    question: "Does it support private file downloads?",
    answer: (
      <p>
        Not yet. You can upload to a private bucket, but the returned URL
        won&apos;t open. For now, create pre-signed download URLs yourself with
        the AWS SDK.
      </p>
    ),
  },
  {
    question: "How does progress tracking work?",
    answer: (
      <p>
        The SDK listens to the browser&apos;s own <code>XMLHttpRequest</code>{" "}
        upload events and passes <code>onProgress</code> a whole number from 0
        to 100.
      </p>
    ),
  },
  {
    question: "Is it open source?",
    answer: (
      <p>
        Yes. The code is <a href={links.github}>on GitHub</a> under the{" "}
        <a href={links.license}>MIT License</a>.
      </p>
    ),
  },
  {
    question: "How can I contribute?",
    answer: (
      <p>
        Fork the repository, create a branch and open a pull request. For bugs
        and ideas, <a href={links.issues}>open an issue</a>.
      </p>
    ),
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="border-t bg-white py-20 sm:py-28">
      <div className={container}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <SectionHeading
            id="faq-title"
            title="Questions developers ask."
            className="lg:sticky lg:top-28 lg:self-start"
          />
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}

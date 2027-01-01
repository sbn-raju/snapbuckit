import Link from "next/link";

import { container, SectionHeading } from "@/components/site/section";
import { CodeBlock, type CodeTab } from "@/components/ui/code-block";
import { links } from "@/lib/site";

const tabs: CodeTab[] = [
  {
    name: "Backend",
    filename: "server.ts",
    code: `import express from "express";
import { createUploadRouter } from "snapbuckit/server";

const app = express();

app.use(express.json());

app.use(
  "/api/upload",
  createUploadRouter({
    bucket: process.env.AWS_BUCKET!,
    region: process.env.AWS_REGION!,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
  })
);

app.listen(3000);`,
  },
  {
    name: "Frontend",
    filename: "upload.ts",
    code: `import { init, uploadFile } from "snapbuckit";

init({
  endpoint: "http://localhost:3000/api/upload"
});

const url = await uploadFile({
  file,
  folder: "avatars",
  onProgress: (progress) => {
    console.log(\`\${progress}%\`);
  }
});`,
  },
  {
    name: "React Example",
    filename: "ProfileUploader.tsx",
    code: `import { useState } from "react";
import { init, uploadFile } from "snapbuckit";

init({ endpoint: "http://localhost:3000/api/upload" });

export function ProfileUploader() {
  const [progress, setProgress] = useState(0);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [error, setError] = useState("");

  async function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");

    try {
      const url = await uploadFile({
        file,
        folder: "profile-images",
        onProgress: setProgress
      });
      setAvatarUrl(url);
    } catch {
      setError("Upload failed. Please try again.");
    }
  }

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleChange} />
      <progress value={progress} max={100} />
      {error && <p role="alert">{error}</p>}
      {avatarUrl && <img src={avatarUrl} alt="Avatar" />}
    </div>
  );
}`,
  },
];

const steps = [
  {
    title: "Mount the router",
    body: (
      <>
        Add <code>express.json()</code> first, then{" "}
        <code>createUploadRouter()</code> with your bucket details.
      </>
    ),
  },
  {
    title: "Allow your site in S3",
    body: (
      <>
        Browsers need a CORS rule on the bucket.{" "}
        <Link href={links.docsCors}>Copy the policy from the docs</Link>.
      </>
    ),
  },
  {
    title: "Upload a file",
    body: (
      <>
        Call <code>init()</code> once, then <code>uploadFile()</code> wherever
        you need it.
      </>
    ),
  },
];

export function Integration() {
  return (
    <section
      aria-labelledby="integration-title"
      className="bg-white pt-12 pb-20 sm:pb-28"
    >
      <div className={container}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading id="integration-title" title="Integrate in minutes." />
            <ol className="mt-8 space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2rem_1fr]">
                  <span className="font-mono text-sm leading-6 text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="mt-1 text-[15px] leading-6 text-slate-600 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <CodeBlock tabs={tabs} label="Integration examples" className="min-w-0" />
        </div>
      </div>
    </section>
  );
}

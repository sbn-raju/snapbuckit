import { Highlight } from "@/components/site/highlight";
import { container, SectionHeading } from "@/components/site/section";
import { cn } from "@/lib/utils";

const manual = `// server
const s3 = new S3Client({ region, credentials });

app.post("/sign", async (req, res) => {
  const key = \`\${folder}/\${Date.now()}-\${req.body.name}\`;
  const command = new PutObjectCommand({
    Bucket, Key: key, ContentType: req.body.type
  });
  const signed = await getSignedUrl(s3, command, {
    expiresIn: 60
  });
  res.json({ signed, key });
});

// browser
const xhr = new XMLHttpRequest();
xhr.open("PUT", signed);
xhr.setRequestHeader("Content-Type", file.type);
xhr.upload.onprogress = (e) => { /* do the math */ };
xhr.onload = () => { /* check the status */ };
xhr.onerror = () => { /* clean up, report */ };
xhr.send(file);`;

const snap = `// server
app.use("/api/upload", createUploadRouter(config));

// browser
init({ endpoint: "/api/upload" });

const url = await uploadFile({
  file,
  onProgress: setProgress
});`;

const rows = [
  ["AWS SDK configuration", "createUploadRouter()"],
  ["Manual URL generation", "init()"],
  ["Custom request handling", "uploadFile()"],
  ["Manual progress tracking", "onProgress callback"],
  ["Error parsing", "One UploadError to catch"],
  ["URL management", "The final asset URL, returned"],
];

export function Comparison() {
  return (
    <section
      aria-labelledby="compare-title"
      className="border-y bg-white py-20 sm:py-28"
    >
      <div className={container}>
        <SectionHeading id="compare-title" title="Less boilerplate. More building.">
          The same upload, written twice. Both use a pre-signed URL, and only one
          of them is yours to maintain.
        </SectionHeading>

        <div className="mt-12 grid items-start gap-5 lg:grid-cols-[1.12fr_1fr] lg:gap-0">
          <figure className="min-w-0 rounded-xl border bg-muted lg:pr-10">
            <figcaption className="px-5 pt-5 text-sm font-medium text-slate-600 sm:px-6">
              Written by hand
            </figcaption>
            <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-6 text-slate-600 sm:px-6">
              <code>{manual}</code>
            </pre>
          </figure>
          <figure className="min-w-0 rounded-xl bg-ink text-slate-200 shadow-[0_24px_60px_-24px_rgb(11_18_32/0.6)] lg:relative lg:-ml-10 lg:mt-16">
            <figcaption className="px-5 pt-5 text-sm font-medium text-white sm:px-6">
              With Snapbuckit
            </figcaption>
            <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7 sm:px-6">
              <code>
                <Highlight code={snap} />
              </code>
            </pre>
          </figure>
        </div>

        <table className="mt-14 w-full text-left text-sm sm:text-base">
          <caption className="sr-only">
            What you write by hand, and what replaces it in Snapbuckit
          </caption>
          <thead>
            <tr className="border-b text-sm text-muted-foreground">
              <th scope="col" className="w-1/2 pr-4 pb-3 font-normal">
                Instead of
              </th>
              <th scope="col" className="pb-3 font-normal">
                You use
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([before, after]) => (
              <tr
                key={before}
                className="group border-b transition-colors hover:bg-muted/70"
              >
                <td className="py-3.5 pr-4 text-slate-600">{before}</td>
                <td
                  className={cn(
                    "py-3.5 font-medium transition-colors group-hover:text-primary",
                    after.includes("()") && "font-mono text-[0.92em]",
                  )}
                >
                  {after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

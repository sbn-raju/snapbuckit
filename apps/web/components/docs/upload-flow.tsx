const steps = [
  {
    from: "Browser",
    to: "Your backend",
    title: "Ask for a URL",
    text: "Sends the file name, MIME type and optional folder as JSON. Never the file.",
  },
  {
    from: "Your backend",
    to: "Browser",
    title: "Return a pre-signed URL",
    text: "Signs an S3 PUT with your AWS keys. The URL expires after 60 seconds.",
  },
  {
    from: "Browser",
    to: "Amazon S3",
    title: "Upload the file",
    text: "Sends the file straight to the bucket and reports progress as it goes.",
  },
];

export function UploadFlow() {
  return (
    <ol
      aria-label="How an upload works"
      className="my-7 grid divide-y rounded-xl border bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0"
    >
      {steps.map((step) => (
        <li key={step.title} className="p-5">
          <p className="text-sm font-medium text-primary">
            {step.from} <span aria-hidden>→</span>
            <span className="sr-only">to</span> {step.to}
          </p>
          <p className="mt-2 font-semibold">{step.title}</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

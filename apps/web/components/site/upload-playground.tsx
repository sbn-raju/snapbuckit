"use client";

import { useEffect, useRef, useState } from "react";
import {
  IconAlertTriangle,
  IconCircleCheckFilled,
  IconFile,
  IconUpload,
} from "@tabler/icons-react";

import { CopyButton } from "@/components/site/copy-button";
import { Highlight } from "@/components/site/highlight";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { cn } from "@/lib/utils";

type DemoFile = { name: string; size: number; type: string };
type Phase = "idle" | "selected" | "signing" | "uploading" | "done" | "failed";
type LogLine = { tag: string; text: string; tone?: "ok" | "bad" };

const samples: DemoFile[] = [
  { name: "team-photo.jpg", size: 3_482_112, type: "image/jpeg" },
  { name: "q3-report.pdf", size: 1_204_224, type: "application/pdf" },
  { name: "demo.mp4", size: 24_117_248, type: "video/mp4" },
];

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}

const snippet = `const url = await uploadFile({
  file,
  folder: "avatars",
  onProgress: (progress) => {
    setProgress(progress);
  }
});`;

// Everything here is simulated. Only the file's name, size and type are read.
export function UploadPlayground() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [file, setFile] = useState<DemoFile | null>(null);
  const [progress, setProgress] = useState(0);
  const [log, setLog] = useState<LogLine[]>([]);
  const [url, setUrl] = useState("");
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const append = (...lines: LogLine[]) => setLog((l) => [...l, ...lines]);

  function select(next: DemoFile) {
    clearTimers();
    setFile({ name: next.name, size: next.size, type: next.type });
    setProgress(0);
    setUrl("");
    setLog([]);
    setPhase("selected");
  }

  function reset() {
    clearTimers();
    setFile(null);
    setLog([]);
    setProgress(0);
    setPhase("idle");
  }

  function upload() {
    if (!file) return;
    clearTimers();
    setProgress(0);
    setPhase("signing");
    setLog([
      {
        tag: "POST",
        text: `/api/upload { fileName, contentType, folder }`,
      },
    ]);

    timers.current.push(
      setTimeout(() => {
        // The real router rejects files the browser can't detect a type for.
        if (!file.type) {
          append(
            { tag: "400", text: "contentType missing", tone: "bad" },
            { tag: "throw", text: "UploadError: File upload failed", tone: "bad" },
          );
          setPhase("failed");
          return;
        }
        const key = `avatars/${Date.now()}-${file.name}`;
        append(
          { tag: "200", text: "{ uploadUrl, fileUrl }", tone: "ok" },
          { tag: "PUT", text: `s3.us-east-1.amazonaws.com/${key}` },
        );
        setPhase("uploading");

        let value = 0;
        const tick = () => {
          value = Math.min(100, value + 2 + Math.round(Math.random() * 5));
          setProgress(value);
          if (value < 100) {
            timers.current.push(setTimeout(tick, 90));
            return;
          }
          timers.current.push(
            setTimeout(() => {
              setUrl(
                `https://my-bucket.s3.us-east-1.amazonaws.com/${key}`,
              );
              append(
                { tag: "200", text: "stored in S3", tone: "ok" },
                { tag: "return", text: "fileUrl", tone: "ok" },
              );
              setPhase("done");
            }, 350),
          );
        };
        tick();
      }, 900),
    );
  }

  const busy = phase === "signing" || phase === "uploading";

  return (
    <div className="relative rounded-2xl border bg-white p-1.5 shadow-[0_40px_80px_-40px_rgb(17_24_39/0.35)]">
      <GlowingEffect
        disabled={false}
        spread={36}
        proximity={80}
        inactiveZone={0.01}
        borderWidth={2}
      />
      <div className="relative grid overflow-hidden rounded-[11px] border lg:grid-cols-[1.08fr_1fr]">
        {/* Code and network log */}
        <div className="order-2 flex min-w-0 flex-col bg-ink text-slate-200 lg:order-1">
          <div className="flex h-11 items-center border-b border-ink-line px-5 font-mono text-xs text-slate-400">
            upload.ts
          </div>
          <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-6">
            <code>
              <Highlight code={snippet} />
            </code>
          </pre>
          <div className="mt-auto border-t border-ink-line">
            <p className="px-5 pt-4 font-mono text-xs text-slate-400">
              Network
            </p>
            <ol className="h-[9.5rem] overflow-hidden px-5 pt-2 pb-4 font-mono text-xs leading-6">
              {log.length === 0 && (
                <li className="text-slate-400">
                  {file ? "Ready to upload." : "Waiting for a file."}
                </li>
              )}
              {log.map((line, index) => (
                <li
                  key={index}
                  className="grid animate-in grid-cols-[3.75rem_1fr] duration-300 fade-in slide-in-from-bottom-1"
                >
                  <span
                    className={cn(
                      "text-[#7cb7ff]",
                      line.tone === "ok" && "text-[#a5e3c3]",
                      line.tone === "bad" && "text-[#ff9f9f]",
                    )}
                  >
                    {line.tag}
                  </span>
                  <span className="truncate text-slate-300">{line.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Upload interface */}
        <div className="order-1 flex min-w-0 flex-col bg-white lg:order-2 lg:min-h-[25.5rem]">
          <div className="flex h-11 items-center justify-between border-b px-5 text-xs text-muted-foreground">
            <span>Try it</span>
            <span>Simulated, nothing leaves your browser</span>
          </div>
          <div className="flex min-h-[21rem] flex-1 flex-col p-5">
            <input
              ref={input}
              type="file"
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={(event) => {
                const picked = event.target.files?.[0];
                if (picked) select(picked);
                event.target.value = "";
              }}
            />

            {!file ? (
              <>
                <button
                  type="button"
                  onClick={() => input.current?.click()}
                  onDragOver={(event) => {
                    event.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(event) => {
                    event.preventDefault();
                    setDragging(false);
                    const dropped = event.dataTransfer.files[0];
                    if (dropped) select(dropped);
                  }}
                  className={cn(
                    "flex flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-slate-300 bg-muted/60 px-4 py-8 text-center transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    dragging && "border-primary bg-primary/10",
                  )}
                >
                  <IconUpload className="mb-2 size-6 text-primary" aria-hidden />
                  <span className="font-medium">
                    Drop a file here, or browse
                  </span>
                  <span className="text-sm text-slate-600">
                    Goes to the avatars folder
                  </span>
                </button>
                <p className="mt-5 text-sm text-muted-foreground">
                  Or use a sample file
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {samples.map((sample) => (
                    <button
                      key={sample.name}
                      type="button"
                      onClick={() => select(sample)}
                      className="h-9 cursor-pointer rounded-md border bg-white px-3 font-mono text-xs transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {sample.name}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col">
                <div className="flex items-center gap-3 rounded-lg border p-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                    <IconFile className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{file.name}</p>
                    <p className="truncate font-mono text-xs text-muted-foreground">
                      {formatSize(file.size)}, {file.type || "unknown type"}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-end justify-between">
                    <p className="text-sm text-slate-600" role="status">
                      {
                        {
                          idle: "",
                          selected: "Ready to upload",
                          signing: "Requesting a signed URL",
                          uploading: "Uploading straight to S3",
                          done: "Upload complete",
                          failed: "Upload failed",
                        }[phase]
                      }
                    </p>
                    <p className="text-4xl leading-none font-semibold tracking-[-0.04em] tabular-nums">
                      {progress}
                      <span className="text-xl text-muted-foreground">%</span>
                    </p>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Upload progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                    className="mt-3 h-2 overflow-hidden rounded-full bg-secondary"
                  >
                    <div
                      className={cn(
                        "h-full origin-left rounded-full bg-primary transition-transform duration-100 ease-linear",
                        phase === "done" && "bg-success",
                      )}
                      style={{ transform: `scaleX(${progress / 100})` }}
                    />
                  </div>
                </div>

                {phase === "done" && (
                  <div className="mt-5 animate-in rounded-lg bg-ink py-1.5 pr-1.5 pl-3.5 duration-300 fade-in slide-in-from-bottom-2">
                    <div className="flex items-center gap-2">
                      <IconCircleCheckFilled
                        className="size-4 shrink-0 text-[#a5e3c3]"
                        aria-hidden
                      />
                      <p className="min-w-0 flex-1 truncate font-mono text-xs text-slate-200">
                        {url}
                      </p>
                      <CopyButton value={url} label="Copy the example asset URL" />
                    </div>
                  </div>
                )}
                {phase === "failed" && (
                  <p className="mt-5 flex gap-2 rounded-lg bg-red-50 p-3.5 text-sm text-red-800">
                    <IconAlertTriangle
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden
                    />
                    Your browser could not detect this file&apos;s type, so the
                    router would reject it. Try a file with a common extension.
                  </p>
                )}

                <div className="mt-auto flex gap-2 pt-5">
                  {phase === "done" || phase === "failed" ? (
                    <button
                      type="button"
                      onClick={reset}
                      className="h-11 flex-1 cursor-pointer rounded-lg border bg-white text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Try another file
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={upload}
                        disabled={busy}
                        className="h-11 flex-1 cursor-pointer rounded-lg bg-primary text-sm font-medium text-white transition-colors hover:bg-[#2968b0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-default disabled:bg-slate-200 disabled:text-slate-600"
                      >
                        {busy ? "Uploading" : "Upload file"}
                      </button>
                      <button
                        type="button"
                        onClick={reset}
                        className="h-11 cursor-pointer rounded-lg border bg-white px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        Start over
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

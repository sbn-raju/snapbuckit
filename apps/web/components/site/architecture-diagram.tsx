"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
} from "@tabler/icons-react";
import { useInView, useReducedMotion } from "motion/react";

import { Highlight } from "@/components/site/highlight";
import { cn } from "@/lib/utils";

const phases = [
  {
    name: "Request",
    summary: "The browser asks your server for permission. No file yet.",
    code: `// Browser to backend, JSON only
{
  fileName: "photo.jpg",
  contentType: "image/jpeg",
  folder: "avatars"
}`,
  },
  {
    name: "Sign",
    summary: "Your server signs a URL with the AWS keys only it holds.",
    code: `// Backend to browser
{
  uploadUrl: "https://my-bucket.s3...&X-Amz-Expires=60",
  fileUrl: "https://my-bucket.s3.../avatars/..."
}`,
  },
  {
    name: "Upload",
    summary: "The file goes from the browser to S3. Your server is not involved.",
    code: `// Browser to S3, the file itself
xhr.open("PUT", uploadUrl);
xhr.setRequestHeader("Content-Type", file.type);
xhr.send(file);`,
  },
  {
    name: "Complete",
    summary: "S3 confirms, and uploadFile() resolves with the asset URL.",
    code: `// Back in your code
const url = await uploadFile({ file });
// https://my-bucket.s3.us-east-1.amazonaws.com
//   /avatars/1716911681000-photo.jpg`,
  },
];

type Box = { x: number; y: number; w: number; h: number };
type Layout = {
  size: [number, number];
  browser: Box;
  backend: Box;
  s3: Box;
  request: string;
  response: string;
  put: string;
  ok: string;
  labels: Record<"request" | "response" | "put" | "ok", [number, number, "start" | "middle" | "end"]>;
};

const wide: Layout = {
  size: [720, 440],
  browser: { x: 16, y: 166, w: 190, h: 108 },
  backend: { x: 514, y: 20, w: 190, h: 108 },
  s3: { x: 514, y: 312, w: 190, h: 108 },
  request: "M 92 166 V 74 Q 92 56 110 56 H 506",
  response: "M 514 98 H 160 Q 142 98 142 116 V 158",
  put: "M 92 274 V 372 Q 92 390 110 390 H 504",
  ok: "M 514 344 H 160 Q 142 344 142 326 V 282",
  labels: {
    request: [310, 44, "middle"],
    response: [328, 120, "middle"],
    put: [310, 416, "middle"],
    ok: [328, 332, "middle"],
  },
};

const narrow: Layout = {
  size: [340, 470],
  browser: { x: 10, y: 10, w: 320, h: 84 },
  backend: { x: 190, y: 200, w: 140, h: 84 },
  s3: { x: 10, y: 376, w: 320, h: 84 },
  request: "M 210 94 V 192",
  response: "M 302 200 V 102",
  put: "M 40 94 V 366",
  ok: "M 150 376 V 102",
  labels: {
    request: [220, 130, "start"],
    response: [294, 172, "end"],
    put: [54, 240, "start"],
    ok: [162, 340, "start"],
  },
};

function Node({
  box,
  title,
  detail,
  active,
}: {
  box: Box;
  title: string;
  detail: string;
  active: boolean;
}) {
  return (
    <g>
      <rect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={10}
        className={cn(
          "fill-ink-raised stroke-ink-line transition-[stroke] duration-500",
          active && "stroke-brand-light",
        )}
        strokeWidth={1.5}
      />
      <text
        x={box.x + 18}
        y={box.y + box.h / 2 - 5}
        className="fill-white text-[16px] font-semibold"
      >
        {title}
      </text>
      <text
        x={box.x + 18}
        y={box.y + box.h / 2 + 18}
        className="fill-slate-400 font-mono text-[12px]"
      >
        {detail}
      </text>
    </g>
  );
}

function Diagram({
  layout,
  phase,
  className,
}: {
  layout: Layout;
  phase: number;
  className?: string;
}) {
  const id = useId();
  const [w, h] = layout.size;
  const meta = { marker: `url(#${id}-meta)`, color: "stroke-[#a5e3c3]" };
  const lines = [
    { key: "request", on: phase === 0, text: w > 400 ? "POST metadata" : "metadata", ...meta },
    { key: "response", on: phase === 1, text: "signed URL", ...meta },
    { key: "put", on: phase === 2, text: "PUT file", marker: `url(#${id}-file)`, color: "stroke-brand-light" },
    { key: "ok", on: phase === 3, text: "200 OK", ...meta },
  ] as const;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label="The browser requests a signed URL from your Express backend, then uploads the file directly to Amazon S3. The file never passes through the backend."
      className={cn("h-auto w-full", className)}
    >
      <defs>
        {[
          ["meta", "#a5e3c3", 7],
          ["file", "#38bdf8", 4],
        ].map(([name, fill, size]) => (
          <marker
            key={name}
            id={`${id}-${name}`}
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth={size}
            markerHeight={size}
            orient="auto"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill={fill as string} />
          </marker>
        ))}
      </defs>
      {lines.map(({ key, on, text, marker, color }) => {
        const file = key === "put";
        const [x, y, anchor] = layout.labels[key];
        return (
          <g key={key}>
            <path
              d={layout[key]}
              fill="none"
              strokeWidth={file ? 5 : 1.5}
              className={file ? "stroke-[#1b3a57]" : "stroke-ink-line"}
            />
            <path
              d={layout[key]}
              fill="none"
              strokeWidth={file ? 5 : 1.75}
              strokeDasharray={file ? "16 8" : "4 8"}
              markerEnd={marker}
              className={cn(
                color,
                "opacity-0 transition-opacity duration-500",
                on && "opacity-100",
                on && (file ? "flow-fast" : "flow"),
              )}
            />
            <text
              x={x}
              y={y}
              textAnchor={anchor}
              className={cn(
                "fill-slate-400 font-mono text-[13px] transition-[fill] duration-500",
                on && "fill-white",
              )}
            >
              {text}
            </text>
          </g>
        );
      })}
      <Node
        box={layout.browser}
        title="Client browser"
        detail="snapbuckit"
        active={phase !== 1}
      />
      <Node
        box={layout.backend}
        title={w > 400 ? "Express backend" : "Express"}
        detail={w > 400 ? "snapbuckit/server" : "holds AWS keys"}
        active={phase === 0 || phase === 1}
      />
      <Node
        box={layout.s3}
        title="Amazon S3"
        detail="your bucket"
        active={phase >= 2}
      />
    </svg>
  );
}

export function ArchitectureDiagram() {
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.3 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!playing || !inView || reduced) return;
    const timer = setInterval(
      () => setPhase((p) => (p + 1) % phases.length),
      4200,
    );
    return () => clearInterval(timer);
  }, [playing, inView, reduced]);

  return (
    <div ref={root} className="mt-12 grid gap-10 lg:grid-cols-[19rem_1fr] lg:gap-14">
      <div className="order-2 lg:order-1">
        <ol className="border-t border-ink-line">
          {phases.map((item, index) => (
            <li key={item.name} className="border-b border-ink-line">
              <button
                type="button"
                aria-pressed={phase === index}
                onClick={() => {
                  setPhase(index);
                  setPlaying(false);
                }}
                className={cn(
                  "group grid w-full cursor-pointer grid-cols-[2rem_1fr] py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-brand-light",
                  phase === index ? "text-white" : "text-slate-400 hover:text-slate-200",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-sm leading-6",
                    phase === index && "text-brand-light",
                  )}
                >
                  {index + 1}
                </span>
                <span>
                  <span className="block font-medium">{item.name}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-400">
                    {item.summary}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          className="mt-4 inline-flex h-10 cursor-pointer items-center gap-2 rounded-md text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-brand-light motion-reduce:hidden"
        >
          {playing ? (
            <IconPlayerPauseFilled className="size-4" aria-hidden />
          ) : (
            <IconPlayerPlayFilled className="size-4" aria-hidden />
          )}
          {playing ? "Pause walkthrough" : "Play walkthrough"}
        </button>
      </div>

      <div className="order-1 min-w-0 lg:order-2">
        <Diagram layout={wide} phase={phase} className="hidden sm:block" />
        <Diagram layout={narrow} phase={phase} className="sm:hidden" />
        <div className="mt-6 grid rounded-lg border border-ink-line bg-ink-raised/60">
          {phases.map((item, index) => (
            <pre
              key={item.name}
              className={cn(
                "col-start-1 row-start-1 min-w-0 overflow-x-auto px-5 py-4 font-mono text-[13px] leading-6 transition-opacity duration-300",
                phase !== index && "invisible opacity-0",
              )}
            >
              <code>
                <Highlight code={item.code} />
              </code>
            </pre>
          ))}
        </div>
      </div>
    </div>
  );
}

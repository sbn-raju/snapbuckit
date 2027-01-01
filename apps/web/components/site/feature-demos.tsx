"use client";

import { useState } from "react";
import { IconFolder, IconFolderOpen } from "@tabler/icons-react";

import { cn } from "@/lib/utils";

export function ProgressDemo() {
  const total = 2_400_000;
  const [loaded, setLoaded] = useState(1_536_000);
  const progress = Math.round((loaded / total) * 100);

  return (
    <div className="flex flex-1 flex-col justify-end">
      <p className="text-7xl leading-none font-semibold tracking-[-0.05em] tabular-nums sm:text-8xl">
        {progress}
        <span className="text-4xl text-white/80">%</span>
      </p>
      <input
        type="range"
        min={0}
        max={total}
        step={8000}
        value={loaded}
        onChange={(event) => setLoaded(Number(event.target.value))}
        aria-label="Bytes sent"
        aria-valuetext={`${progress} percent`}
        style={{ "--fill": `${progress}%` } as React.CSSProperties}
        className="progress-range mt-6 h-6 w-full cursor-grab active:cursor-grabbing"
      />
      <p className="mt-2 font-mono text-xs text-white">
        onProgress({progress}) // {loaded.toLocaleString("en-US")} bytes
      </p>
    </div>
  );
}

const folders = ["avatars", "invoices", "users/uploads"];

export function FolderDemo() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex-1 font-mono text-[13px]">
      <p className="text-slate-600">my-bucket/</p>
      <ul className="mt-1 ml-1.5 border-l">
        {folders.map((folder, index) => {
          const Icon = active === index ? IconFolderOpen : IconFolder;
          return (
            <li key={folder}>
              <button
                type="button"
                aria-expanded={active === index}
                onClick={() => setActive(index)}
                className={cn(
                  "flex h-8 w-full cursor-pointer items-center gap-2 rounded-r-md pl-3 text-left transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary",
                  active === index && "text-primary",
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden />
                {folder}/
              </button>
              {active === index && (
                <p className="truncate pb-1 pl-9 text-xs text-slate-600">
                  1716911681000-file.png
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

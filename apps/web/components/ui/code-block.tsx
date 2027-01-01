"use client";

// Adapted from @aceternity/code-block. Changes: the site's own small
// highlighter replaces react-syntax-highlighter, tabs follow the ARIA tabs
// pattern, and the copy button is also available in tabbed mode.
import { useId, useRef, useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { Highlight } from "@/components/site/highlight";
import { cn } from "@/lib/utils";

export type CodeTab = { name: string; filename?: string; code: string };

export function CodeBlock({
  tabs,
  label,
  className,
  panelsClassName = "h-[32rem]",
}: {
  tabs: CodeTab[];
  label: string;
  className?: string;
  panelsClassName?: string;
}) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function onKeyDown(event: React.KeyboardEvent) {
    const next = {
      ArrowRight: (active + 1) % tabs.length,
      ArrowLeft: (active - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl bg-ink text-slate-200 shadow-[0_24px_60px_-24px_rgb(11_18_32/0.55)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-ink-line pr-2">
        <div
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
          className="flex min-w-0 overflow-x-auto"
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.name}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel-${index}`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              className={cn(
                "relative h-12 shrink-0 cursor-pointer px-4 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-light",
                active === index
                  ? "text-white after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-brand-light"
                  : "text-slate-400 hover:text-slate-200",
              )}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <CopyButton
          key={active}
          value={tabs[active].code}
          label={`Copy ${tabs[active].filename ?? tabs[active].name}`}
        />
      </div>
      {/* Fixed height by default, so switching tabs never moves the page. */}
      <div className={cn("grid", panelsClassName)}>
        {tabs.map((tab, index) => (
          <div
            key={tab.name}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            tabIndex={active === index ? 0 : -1}
            className={cn(
              "col-start-1 row-start-1 min-h-0 min-w-0 overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-light",
              active !== index && "invisible",
            )}
          >
            {tab.filename && (
              <p className="px-5 pt-4 font-mono text-xs text-slate-400">
                {tab.filename}
              </p>
            )}
            <pre className="overflow-x-auto px-5 pt-3 pb-5 font-mono text-[13px] leading-6">
              <code>
                <Highlight code={tab.code} />
              </code>
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}

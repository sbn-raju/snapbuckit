"use client";

import { Accordion } from "@base-ui/react/accordion";
import { IconPlus } from "@tabler/icons-react";

export function FaqList({
  items,
}: {
  items: { question: string; answer: React.ReactNode }[];
}) {
  return (
    <Accordion.Root hiddenUntilFound defaultValue={[0]} className="border-t">
      {items.map((item, index) => (
        <Accordion.Item key={item.question} value={index} className="border-b">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-base font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary sm:text-lg">
              {item.question}
              <IconPlus
                aria-hidden
                className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-data-[panel-open]:rotate-45"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-300 ease-out data-[ending-style]:h-0 data-[starting-style]:h-0">
            <div className="max-w-prose pb-6 leading-7 text-slate-600 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-foreground">
              {item.answer}
            </div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

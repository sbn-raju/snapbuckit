"use client";

// Adapted from @aceternity/text-generate-effect: starts when scrolled into view,
// renders inline so it can sit inside a heading, and respects reduced motion.
import { useEffect } from "react";
import { stagger, useAnimate, useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}) => {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const inView = useInView(scope, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    animate(
      "span",
      { opacity: 1, filter: filter ? "blur(0px)" : "none" },
      reduced ? { duration: 0 } : { duration, delay: stagger(0.09) },
    );
  }, [animate, duration, filter, inView, reduced]);

  return (
    <span ref={scope} className={cn(className)}>
      {words.split(" ").map((word, idx) => (
        <span
          key={word + idx}
          className="opacity-0"
          style={{ filter: filter ? "blur(8px)" : "none" }}
        >
          {word}{" "}
        </span>
      ))}
    </span>
  );
};

import { cn } from "@/lib/utils";

export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function SectionHeading({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2
        id={id}
        className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-[2.75rem]"
      >
        {title}
      </h2>
      {children && (
        <p className="mt-4 text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
          {children}
        </p>
      )}
    </div>
  );
}

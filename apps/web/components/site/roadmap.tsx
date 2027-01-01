import { container, SectionHeading } from "@/components/site/section";
import { links } from "@/lib/site";

const planned = [
  ["Multiple file uploads", "A batch API, uploadFiles()."],
  ["Automatic retries", "Exponential backoff for shaky connections."],
  ["Upload cancellation", "Stop an upload while it is in progress."],
  ["Drop-in UI components", "Drag-and-drop uploaders for React and Vue."],
  ["Cloudflare R2 support", "The same API, with R2 as the target."],
  ["Supabase Storage support", "The same API, with Supabase as the target."],
];

export function Roadmap() {
  return (
    <section aria-labelledby="roadmap-title" className="border-t py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          id="roadmap-title"
          title="Built for today. Evolving for tomorrow."
        >
          These features are planned. None of them is available yet, and the
          order may change.{" "}
          <a
            href={links.issues}
            className="text-primary underline underline-offset-4"
          >
            Tell us what you need first
          </a>
          .
        </SectionHeading>
        <ul className="mt-12 grid md:grid-cols-2 md:gap-x-14">
          {planned.map(([name, detail]) => (
            <li
              key={name}
              className="group flex items-start gap-4 border-t border-dashed border-slate-300 py-5"
            >
              <span
                aria-hidden
                className="mt-1.5 size-3 shrink-0 rounded-full border-2 border-dashed border-primary transition-colors group-hover:bg-primary/20"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-medium">{name}</h3>
                <p className="mt-1 text-[15px] text-slate-600">{detail}</p>
              </div>
              <span className="text-sm text-muted-foreground">Planned</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

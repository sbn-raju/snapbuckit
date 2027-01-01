import { ArchitectureDiagram } from "@/components/site/architecture-diagram";
import { container } from "@/components/site/section";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";

export function Architecture() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-title"
      className="bg-ink py-20 text-white sm:py-28"
    >
      <div className={container}>
        <h2
          id="architecture-title"
          className="max-w-3xl text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl"
        >
          <TextGenerateEffect words="Your server signs. Your browser uploads. S3 stores." />
        </h2>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
          Your backend handles a small JSON request. The file takes the thick
          blue line, straight to your bucket.
        </p>
        <ArchitectureDiagram />
      </div>
    </section>
  );
}

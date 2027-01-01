import { IconBrandGithub } from "@tabler/icons-react";

import { container } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { RaindropShader } from "@/components/ui/raindrop-shader";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title">
      <RaindropShader src="/snapbuckit-home-image.webp">
        {/* Darkens the image so the text stays readable. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-ink/90 via-ink/80 to-ink/60 sm:from-ink/85 sm:via-ink/60 sm:to-transparent"
        />
        <div className={cn(container, "relative z-10 py-28 text-white sm:py-40")}>
          <h2
            id="cta-title"
            className="max-w-2xl text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-6xl"
          >
            Stop writing upload boilerplate.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-7 text-slate-100">
            Give your application a simpler, safer way to upload files directly to
            Amazon S3.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#installation"
              className={cn(
                buttonVariants(),
                "h-12 bg-white px-5 text-[15px] text-foreground hover:bg-slate-200",
              )}
            >
              Install Snapbuckit
            </a>
            <a
              href={links.github}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 gap-2 border-white/50 bg-ink/40 px-5 text-[15px] text-white hover:bg-white/15 hover:text-white",
              )}
            >
              <IconBrandGithub aria-hidden />
              Explore GitHub
            </a>
          </div>
        </div>
      </RaindropShader>
    </section>
  );
}

import { IconArrowRight, IconBrandGithub } from "@tabler/icons-react";

import { container } from "@/components/site/section";
import { UploadPlayground } from "@/components/site/upload-playground";
import { buttonVariants } from "@/components/ui/button";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";
import { Spotlight } from "@/components/ui/spotlight";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-20 sm:pb-28"
    >
      <Spotlight
        fill="#38bdf8"
        className="-top-40 left-0 md:-top-20 md:left-60"
      />
      <div className={cn(container, "relative z-[2]")}>
        <div className="grid items-end gap-8 pt-14 pb-12 sm:pt-20 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <h1
            id="hero-title"
            className="text-[2.6rem] leading-[1] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[4.6rem]"
          >
            Ship S3 uploads.
            <br />
            <span className="text-primary">Not upload infrastructure.</span>
          </h1>
          <div>
            <p className="text-base leading-7 text-pretty text-slate-600 sm:text-[17px]">
              Secure, direct-to-S3 uploads with built-in progress tracking. Skip
              AWS SDK boilerplate, eliminate server-side file streaming, and
              integrate uploads with just a few lines of TypeScript.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MovingBorderButton
                as="a"
                href="#installation"
                borderRadius="0.625rem"
                duration={4000}
                containerClassName="h-12 w-auto p-[2px] bg-[#245f9f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                borderClassName="bg-[radial-gradient(#bae6fd_40%,transparent_60%)] opacity-100"
                className="gap-2 border-0 bg-primary px-5 text-[15px] font-medium transition-colors hover:bg-[#2968b0]"
              >
                Get Started
                <IconArrowRight className="size-4" aria-hidden />
              </MovingBorderButton>
              <a
                href={links.github}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-12 gap-2 bg-white px-5 text-[15px]",
                )}
              >
                <IconBrandGithub aria-hidden />
                Explore GitHub
              </a>
            </div>
          </div>
        </div>

        <UploadPlayground />

        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-600">
          <li>TypeScript ready</li>
          <li>MIT licensed</li>
          <li>Open source</li>
          <li>Lightweight SDK</li>
        </ul>
      </div>
    </section>
  );
}

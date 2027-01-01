import { Architecture } from "@/components/site/architecture";
import { Community } from "@/components/site/community";
import { Comparison } from "@/components/site/comparison";
import { Faq } from "@/components/site/faq";
import { Features } from "@/components/site/features";
import { FinalCta } from "@/components/site/final-cta";
import { Hero } from "@/components/site/hero";
import { Installation } from "@/components/site/installation";
import { Integration } from "@/components/site/integration";
import { Roadmap } from "@/components/site/roadmap";
import { Security } from "@/components/site/security";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Comparison />
        <Architecture />
        <Features />
        <Installation />
        <Integration />
        <Security />
        <Faq />
        <Roadmap />
        <Community />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}

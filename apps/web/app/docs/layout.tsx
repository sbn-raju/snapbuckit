import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <>
      <SiteHeader />
      {children}
      <div className="border-t bg-white">
        <SiteFooter />
      </div>
    </>
  );
}

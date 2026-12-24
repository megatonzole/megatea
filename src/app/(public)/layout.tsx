import { SiteFooter } from "@/components/layout/site-footer";
import { BottomNav } from "@/components/layout/site-nav";
import { SiteHeader } from "@/components/layout/site-header";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      {/* Room for the phone bottom bar, in the footer colour. */}
      <div aria-hidden className="h-[calc(3.5rem+env(safe-area-inset-bottom))] bg-footer-navy md:hidden" />
      <BottomNav />
    </>
  );
}

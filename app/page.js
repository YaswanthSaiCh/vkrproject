import { HeroVideo } from "@/components/layout/hero-video";
import { SectionHeading } from "@/components/sections/section-heading";
import { InstitutionsGrid } from "@/components/sections/institutions-grid";
import { PrincipalsMessage } from "@/components/sections/principals-message";
import { HighlightsList } from "@/components/sections/highlights-list";
export default function Home() {
  return (
    <div>
      <HeroVideo />

      <section className="py-16 md:py-20 animate-in fade-in duration-500">
        <div className="container mx-auto max-w-6xl px-4">
          <SectionHeading
            title="Our Institutions"
            subtitle="Academic offerings at VKR Group."
          />
          <InstitutionsGrid />
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/50 animate-in fade-in duration-500 fill-mode-both delay-75">
        <div className="container mx-auto max-w-6xl px-4">
          <SectionHeading
            title="Principal's Message"
            subtitle="A message from our leadership."
          />
          <PrincipalsMessage />
        </div>
      </section>

      <section className="py-16 md:py-20 animate-in fade-in duration-500 fill-mode-both delay-150">
        <div className="container mx-auto max-w-6xl px-4">
          <SectionHeading
            title="Institutional Highlights"
            subtitle="Our strengths and achievements."
          />
          <HighlightsList />
        </div>
      </section>
    </div>
  );
}

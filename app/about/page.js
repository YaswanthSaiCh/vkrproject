import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/layout/page-hero";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/sections/section-heading";
import { siteName, vision, missionPoints, tagline, images, secretaryContent } from "@/lib/content";

export default function AboutPage() {
  return (
    <div>
      <PageHero title={`About ${siteName}`} subtitle={tagline} />

      <SectionContainer variant="muted">
        <SectionHeading title="Our Campus" />
        <div className="relative mx-auto max-w-4xl aspect-video overflow-hidden border border-border bg-muted animate-in fade-in duration-500">
          <Image
            src={images.campus}
            alt="VKR Group campus"
            fill
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>
      </SectionContainer>

      <SectionContainer>
        <SectionHeading title="Our Vision" />
        <Card className="max-w-3xl mx-auto animate-in fade-in duration-500 delay-75">
          <CardContent className="pt-6">
            <p className="text-muted-foreground leading-relaxed">{vision}</p>
          </CardContent>
        </Card>
      </SectionContainer>

      <SectionContainer variant="muted">
        <SectionHeading title="Our Mission" />
        <div className="mx-auto max-w-2xl space-y-4">
          {missionPoints.map((point, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 border-l-4 border-primary pl-6 animate-in fade-in duration-500 fill-mode-both ${i === 0 ? "" : i === 1 ? "delay-75" : i === 2 ? "delay-150" : "delay-225"}`}
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded border border-primary/30 bg-primary/5 text-sm font-medium text-primary">
                {i + 1}
              </span>
              <p className="text-muted-foreground leading-relaxed pt-0.5">
                {point}
              </p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer>
        <SectionHeading title="Founder" />
        <div className="max-w-2xl mx-auto border border-border bg-card overflow-hidden animate-in fade-in duration-500">
          <div className="flex flex-col sm:flex-row">
            <div className="relative w-full sm:w-52 shrink-0 aspect-[3/4]">
              <Image
                src={images.founder}
                alt="Late Sri. V. Venkateswara Rao"
                fill
                className="object-cover object-[center_15%]"
                sizes="(max-width: 640px) 100vw, 208px"
              />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-center border-l-4 border-l-primary">
              <h3 className="text-lg font-bold text-primary">
                Late Sri. V. Venkateswara Rao
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                B.Com — Founder, V.K.R, V.N.B. & A.G.K. College of Engineering
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                The institution was established under the vision of our founder
                to spread quality technical education to rural areas and
                contribute to society.
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer variant="muted">
        <SectionHeading title="Secretary's Message" />
        <div className="max-w-2xl mx-auto border border-border bg-card overflow-hidden animate-in fade-in duration-500 delay-75">
          <div className="flex flex-col sm:flex-row">
            <div className="relative w-full sm:w-52 shrink-0 aspect-[3/4]">
              <Image
                src={images.secretary}
                alt={secretaryContent.name}
                fill
                className="object-cover object-center"
                sizes="(max-width: 640px) 100vw, 208px"
              />
            </div>
            <div className="flex-1 p-6 flex flex-col justify-center border-l-4 border-l-primary">
              <h3 className="text-lg font-bold text-primary">
                {secretaryContent.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {secretaryContent.degrees ? `${secretaryContent.degrees} — ` : ""}
                {secretaryContent.title}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                {secretaryContent.message}
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}

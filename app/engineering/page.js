import Link from "next/link";
import Image from "next/image";
import {
  Library,
  Landmark,
  Car,
  HandHeart,
  Mail,
  Mic2,
  PhoneCall,
  Medal,
} from "lucide-react";
import { buttonVariants } from "@/lib/button-variants";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PageHero } from "@/components/layout/page-hero";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/sections/section-heading";
import {
  engineeringCourses,
  facilities,
  team,
  placementLogos,
  placementStats,
  images,
} from "@/lib/content";
import { PlacementMarquee } from "@/components/sections/placement-marquee";
import { PlacementStats } from "@/components/sections/placement-stats";

const facilityIcons = {
  BookOpen: Library,
  Building2: Landmark,
  Bus: Car,
  Heart: HandHeart,
  Music: Mic2,
  Trophy: Medal,
};

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function EngineeringPage() {
  return (
    <div>
      <PageHero
        title="V.K.R, V.N.B & A.G.K. College of Engineering"
        subtitle="(Autonomous) — Affiliated to JNTUK, AICTE Approved"
        logo={images.logoShort}
        logoAlt="Engineering"
        image={images.construction}
        imageAlt="VKR campus"
      />

      <SectionContainer>
        <SectionHeading
          title="Placement Statistics"
          subtitle="Placement statistics for our graduates."
        />
        <PlacementStats stats={placementStats} />
      </SectionContainer>

      <SectionContainer variant="muted">
        <SectionHeading
          title="Placement Partners"
          subtitle="Companies that recruit from our campus."
        />
        <PlacementMarquee logos={placementLogos} />
      </SectionContainer>

      <SectionContainer>
        <SectionHeading
          title="Courses Offered"
          subtitle="Undergraduate and postgraduate programs."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {engineeringCourses.map((course, i) => (
            <Card key={course.slug} className={`animate-in fade-in duration-500 fill-mode-both hover:scale-[1.01] transition-transform duration-200 ${i === 0 ? "delay-75" : i === 1 ? "delay-150" : i === 2 ? "delay-225" : ""}`}>
              <CardHeader>
                <CardTitle className="text-base">{course.name}</CardTitle>
                <CardDescription>{course.short}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href="#"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Learn more
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer variant="muted">
        <SectionHeading
          title="Facilities"
          subtitle="Campus amenities for students and staff."
        />
        <div className="flex flex-wrap gap-6">
          {facilities.map((fac, i) => {
            const Icon = facilityIcons[fac.icon] || Library;
            const delayClass = i === 0 ? "" : i === 1 ? "delay-75" : i === 2 ? "delay-150" : i === 3 ? "delay-225" : i === 4 ? "delay-300" : "delay-375";
            return (
              <div
                key={fac.name}
                className={`flex items-center gap-4 border border-border border-l-4 border-l-primary bg-muted/30 p-4 min-w-[200px] hover:scale-[1.01] transition-transform duration-200 animate-in fade-in duration-500 fill-mode-both ${delayClass}`}
              >
                <div className="flex size-10 shrink-0 items-center justify-center border border-primary/30 bg-primary/5 text-primary">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{fac.name}</h3>
                  <p className="text-xs text-muted-foreground">{fac.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </SectionContainer>

      <SectionContainer>
        <SectionHeading
          title="Our Team"
          subtitle="Leadership and key contacts."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => {
            const delayClass = i === 0 ? "" : i === 1 ? "delay-75" : i === 2 ? "delay-150" : i === 3 ? "delay-225" : "delay-300";
            return (
            <Card key={member.name} className={`overflow-hidden p-0 gap-0 border-l-0 hover:scale-[1.01] transition-transform duration-200 animate-in fade-in duration-500 fill-mode-both ${delayClass}`}>
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-muted">
                    <Avatar size="lg" className="size-24">
                      <AvatarFallback className="text-2xl">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 px-4 pb-4 pt-8 text-white">
                  <div>
                    <CardTitle className="text-base font-semibold text-white">
                      {member.name}
                    </CardTitle>
                    {member.degrees && (
                      <p className="mt-0.5 text-xs text-white/90">
                        {member.degrees}
                      </p>
                    )}
                    <CardDescription className="mt-1 text-xs text-white/80">
                      {member.role}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col gap-1.5 border-t border-white/20 pt-3">
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-2 truncate text-sm text-white/95 hover:text-white hover:underline"
                        title={member.email}
                      >
                        <Mail className="size-3.5 shrink-0" />
                        <span className="truncate">{member.email}</span>
                      </a>
                    )}
                    {member.phone && (
                      <a
                        href={`tel:${member.phone}`}
                        className="flex items-center gap-2 text-sm text-white/95 hover:text-white hover:underline"
                      >
                        <PhoneCall className="size-3.5 shrink-0" />
                        {member.phone}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
          })}
        </div>
      </SectionContainer>
    </div>
  );
}

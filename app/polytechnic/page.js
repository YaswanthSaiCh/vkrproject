import Link from "next/link";
import { buttonVariants } from "@/lib/button-variants";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHero } from "@/components/layout/page-hero";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/sections/section-heading";
import { polytechnicDepartments, vision, missionPoints } from "@/lib/content";

export default function PolytechnicPage() {
  return (
    <div>
      <PageHero
        title="VKR & VNB Polytechnic"
        subtitle="Diploma programs. SBTET affiliated, AICTE approved."
      />

      <SectionContainer>
        <SectionHeading title="About Us" />
        <p className="mx-auto max-w-3xl text-muted-foreground leading-relaxed animate-in fade-in duration-500">
          V.K.R. & V.N.B. Polytechnic is affiliated to State Board of Technical
          Education & Training, A.P., Hyderabad and approved by All India
          Council for Technical Education, New Delhi. The college offers diploma
          programs in Automobile, Civil, Computer, Electronics and
          Communication, Electrical and Electronics, and Mechanical Engineering.
          A variety of teaching and learning techniques are employed to impart
          knowledge and skills to students across departments.
        </p>
      </SectionContainer>

      <SectionContainer variant="muted">
        <SectionHeading
          title="Departments"
          subtitle="Diploma programs offered."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {polytechnicDepartments.map((dept, i) => (
            <Card key={dept.slug} className={`animate-in fade-in duration-500 fill-mode-both hover:scale-[1.01] transition-transform duration-200 ${i === 0 ? "delay-75" : i === 1 ? "delay-150" : i === 2 ? "delay-225" : ""}`}>
              <CardHeader>
                <CardTitle className="text-base">{dept.name}</CardTitle>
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

      <SectionContainer>
        <SectionHeading title="Vision & Mission" />
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="animate-in fade-in duration-500 delay-75">
            <CardHeader>
              <CardTitle>Our Vision</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                {vision}
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="animate-in fade-in duration-500 delay-150">
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground leading-relaxed">
                {missionPoints.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </CardHeader>
          </Card>
        </div>
      </SectionContainer>
    </div>
  );
}

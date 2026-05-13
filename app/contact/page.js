import { Mail, Compass, PhoneCall, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHero } from "@/components/layout/page-hero";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/sections/section-heading";
import { ContactInfoCard } from "@/components/sections/contact-info-card";
import { contactInfo, admissionInfo, mapEmbedUrl } from "@/lib/content";

export default function ContactPage() {
  return (
    <div>
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with the institution."
        image="/images/vkradmissionsbanner.jpeg"
        imageAlt="VKR admissions banner"
      />

      <SectionContainer>
        {admissionInfo?.collegeCode && (
          <Card className="mb-10 border-0 border-l-4 border-l-primary bg-primary/5 animate-in fade-in duration-500">
            <div className="pt-6 px-4 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded border border-primary/30 bg-primary/10 text-primary">
                    <BookOpen className="size-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Admissions 2025</h3>
                    <p className="text-sm text-muted-foreground">
                      {admissionInfo.eamcetLabel || "EAMCET College Code"}:{" "}
                      <span className="font-bold text-primary">
                        {admissionInfo.collegeCode}
                      </span>
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground sm:ml-auto">
                  Use this code when filling EAMCET counselling form.
                </p>
              </div>
            </div>
          </Card>
        )}
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title="Contact Information" />
            <div className="space-y-4">
              <ContactInfoCard
                icon={Compass}
                title="Address"
                description={contactInfo.address}
                className="animate-in fade-in duration-500 fill-mode-both"
              />
              <ContactInfoCard
                icon={PhoneCall}
                title="Phone"
                description={contactInfo.phone}
                className="animate-in fade-in duration-500 fill-mode-both delay-75"
              />
              <ContactInfoCard
                icon={Mail}
                title="Email"
                description={contactInfo.email}
                className="animate-in fade-in duration-500 fill-mode-both delay-150"
              />
            </div>
          </div>
          <div>
            <SectionHeading title="Send a message" />
            <div className="border-l-4 border-l-primary pl-6 animate-in fade-in duration-500 fill-mode-both delay-75">
              <form className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Your message" rows={4} />
                  </div>
                  <Button type="submit">Send message</Button>
                </form>
              </div>
          </div>
        </div>

        {mapEmbedUrl && (
          <div className="mt-12 animate-in fade-in duration-500 fill-mode-both delay-150">
            <SectionHeading title="Location" subtitle="Find us on the map." />
            <div className="relative w-full aspect-video overflow-hidden border border-border bg-muted">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="VKR Group of Institutions location"
                className="absolute inset-0"
              />
            </div>
          </div>
        )}
      </SectionContainer>
    </div>
  );
}

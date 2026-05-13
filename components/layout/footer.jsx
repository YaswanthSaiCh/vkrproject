import Link from "next/link";
import Image from "next/image";
import {
  siteName,
  tagline,
  heroContent,
  contactInfo,
  footerCampuses,
  footerQuickLinks,
  footerDesignCredit,
  footerBadges,
  images,
  footerTagline,
} from "@/lib/content";

export function Footer() {
  const phoneFormatted = contactInfo.phone.split(/\s*,\s*/)[0];
  const phoneTel = `+91${phoneFormatted?.replace(/\D/g, "") || ""}`;

  return (
    <footer className="bg-primary text-primary-foreground animate-in fade-in duration-400">
      <div className="container mx-auto max-w-6xl px-4 py-10">
        {/* Upper section - 4 columns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Institution Info */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Image
                src={images.logo}
                alt=""
                width={350}
                height={100}
                className="shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(255,255,255,0.3)]"
              />
            </div>
            <p className="text-xs text-primary-foreground/90 leading-relaxed">
              {footerTagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-accent border-b-2 border-accent/50 pb-1.5 w-fit">
              Quick Links
            </h3>
            <nav className="mt-3 flex flex-col gap-2">
              {footerQuickLinks.map((link) => (
                <Link
                  key={`${link.href}-${link.label}`}
                  href={link.href}
                  className="text-sm text-primary-foreground/90 transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Campuses */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-accent border-b-2 border-accent/50 pb-1.5 w-fit">
              Campuses
            </h3>
            <div className="mt-3 space-y-4">
              {footerCampuses.map((campus) => (
                <div key={campus.name} className="border-l-2 border-accent pl-3">
                  <p className="text-sm font-bold text-primary-foreground">
                    {campus.name}
                  </p>
                  <p className="mt-0.5 text-sm text-primary-foreground/75">
                    {campus.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-accent border-b-2 border-accent/50 pb-1.5 w-fit">
              Contact Us
            </h3>
            <div className="mt-3 space-y-2 text-sm">
              <a
                href={`tel:${phoneTel}`}
                className="block text-primary-foreground/90 transition-colors hover:text-primary-foreground"
              >
                Phone: +91 {phoneFormatted}
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="block text-primary-foreground/90 transition-colors hover:text-primary-foreground"
              >
                Email: {contactInfo.email}
              </a>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {footerBadges.map((src) => (
                <div
                  key={src}
                  className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-foreground/10"
                >
                  <Image
                    src={src}
                    alt=""
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/20 pt-6 text-sm text-primary-foreground/80">
          <p>
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
          <p>{footerDesignCredit}</p>
        </div>
      </div>
    </footer>
  );
}

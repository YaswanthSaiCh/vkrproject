import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { navLinks, siteName, images } from "@/lib/content";

const MobileNavSheet = dynamic(
  () =>
    import("@/components/layout/mobile-nav-sheet").then((m) => ({
      default: m.MobileNavSheet,
    })),
  { ssr: true }
);

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background">
      <div className="container mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center shrink-0" aria-label={siteName}>
          <Image
            src={images.logoShort}
            alt=""
            width={120}
            height={40}
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-muted-foreground hover:text-foreground font-medium transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-[width] after:duration-200 after:content-[''] hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <MobileNavSheet />
      </div>
    </header>
  );
}

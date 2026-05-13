"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeft, Home, Info, GraduationCap, Building2, Mail } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, siteName } from "@/lib/content";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/lib/button-variants";

const linkIcons = {
  Home,
  About: Info,
  Engineering: GraduationCap,
  Polytechnic: Building2,
  Contact: Mail,
};

export function MobileNavSheet() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button
            type="button"
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
            aria-label="Open menu"
          >
            <PanelLeft className="size-5" />
          </button>
        }
      />
      <SheetContent side="right" className="w-[300px] sm:w-[320px]">
        <SheetHeader className="border-b border-border pb-4">
          <SheetTitle className="text-lg font-bold text-foreground pr-8">
            {siteName}
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 pt-6">
          {navLinks.map((link) => {
            const Icon = linkIcons[link.label] || Home;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3.5 text-base font-semibold transition-colors duration-200",
                  "border-l-4 -ml-px pl-[15px]",
                  isActive
                    ? "border-l-primary bg-primary/5 text-foreground"
                    : "border-l-transparent text-muted-foreground hover:border-l-primary/50 hover:bg-muted/50 hover:text-foreground"
                )}
              >
                <Icon className="size-5 shrink-0 text-primary/70" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

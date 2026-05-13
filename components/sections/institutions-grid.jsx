"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { images } from "@/lib/content";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/lib/button-variants";

const institutions = [
  {
    name: "Engineering",
    description:
      "B.Tech and MBA programs across CSE, ECE, EEE, Civil and Mechanical.",
    logo: images.engineeringLogo,
    href: "/engineering",
    tags: ["B.Tech", "MBA"],
    cta: "Engineering Programs",
  },
  {
    name: "Polytechnic",
    description:
      "Diploma programs in Automobile, Civil, Computer, ECE, EEE, and Mechanical.",
    logo: images.polytechnicLogo,
    href: "/polytechnic",
    tags: ["Diploma"],
    cta: "Polytechnic Programs",
  },
];

export function InstitutionsGrid() {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid gap-6 md:grid-cols-2">
      {institutions.map((inst, i) => (
        <Link
          key={inst.name}
          href={inst.href}
          className={cn(
            "group flex overflow-hidden border-l-4 border-l-primary bg-card transition-transform duration-150 hover:scale-[1.01]",
            isInView && "animate-in fade-in slide-in-from-bottom-12 duration-1000 fill-mode-both",
            isInView && i === 1 && "delay-200"
          )}
        >
          <div className="flex shrink-0 items-center justify-center w-2/5 min-w-[140px] py-8 bg-muted/30">
            <Image
              src={inst.logo}
              alt={inst.name}
              width={120}
              height={120}
              className="object-contain"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center px-6 py-6">
            <h3 className="text-xl font-bold tracking-tight md:text-2xl">
              {inst.name}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {inst.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {inst.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-border bg-muted/50 px-2 py-0.5 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4 w-fit")}>
              {inst.cta}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

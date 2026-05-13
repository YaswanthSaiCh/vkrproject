"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  heroVideo,
  heroCarouselImages,
  siteName,
  tagline,
} from "@/lib/content";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/lib/button-variants";
import { NewsTicker } from "@/components/sections/news-ticker";

const CAROUSEL_INTERVAL_MS = 5000;

export function HeroVideo() {
  const [videoError, setVideoError] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const videoRef = useRef(null);
  const bgRef = useRef(null);

  const videoSrc = heroVideo?.src;
  const poster = heroVideo?.poster;
  const carouselImages = heroCarouselImages?.length
    ? heroCarouselImages
    : [heroVideo?.fallbackImage || "/images/college-building.jpg"];

  const showVideo = videoSrc && !videoError;
  const intervalRef = useRef(null);

  const goToSlide = useCallback(
    (index) => {
      setCarouselIndex((prev) => {
        const next =
          index < 0
            ? carouselImages.length - 1
            : index >= carouselImages.length
              ? 0
              : index;
        return next;
      });
    },
    [carouselImages.length],
  );

  const goPrev = () => goToSlide(carouselIndex - 1);
  const goNext = () => goToSlide(carouselIndex + 1);

  // Parallax effect - higher speed = more visible movement
  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;

      const scrollY = window.scrollY;
      const speed = 0.5;

      bgRef.current.style.transform = `translateY(${scrollY * speed}px)`;
    };

    const onScroll = () => {
      requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Carousel interval - cycle images when not showing video
  useEffect(() => {
    if (showVideo) return;

    intervalRef.current = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselImages.length);
    }, CAROUSEL_INTERVAL_MS);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [showVideo, carouselImages.length]);

  return (
    <section className="group relative min-h-[calc(100svh-8rem)] md:min-h-[calc(100svh-6.5rem)] w-full overflow-hidden">
      {/* Background layer (parallax) */}
      <div ref={bgRef} className="absolute -inset-20 will-change-transform">
        {showVideo ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={poster}
            className="h-full w-full object-cover"
            onError={() => setVideoError(true)}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          <div className="relative h-full w-full">
            {carouselImages.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt="Campus"
                fill
                priority={i === 0}
                sizes="100vw"
                className={cn(
                  "object-cover transition-opacity duration-700",
                  i === carouselIndex ? "opacity-100 z-10" : "opacity-0 z-0",
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-[calc(100svh-8rem)] md:min-h-[calc(100svh-6.5rem)] flex-col items-center justify-center px-4 text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both">
          {siteName}
        </h1>

        <p className="mt-3 max-w-2xl text-xl text-white/90 leading-relaxed md:text-2xl animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both delay-75">
          {tagline}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both delay-150">
          <Link
            href="/engineering"
            className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
          >
            Engineering Programs
          </Link>

          <Link
            href="/polytechnic"
            className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
          >
            Polytechnic Programs
          </Link>
        </div>
      </div>

      {/* Carousel controls - only when carousel is active, visible on hover */}
      {!showVideo && carouselImages.length > 1 && (
        <div className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:pointer-events-auto">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="pointer-events-auto absolute left-4 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <ChevronLeft className="size-6" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="pointer-events-auto absolute right-4 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <ChevronRight className="size-6" />
          </button>
          <div className="pointer-events-auto absolute bottom-20 left-1/2 flex max-w-[90vw] -translate-x-1/2 flex-nowrap justify-center gap-1.5 overflow-x-auto py-2">
            {carouselImages.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={cn(
                  "size-2 shrink-0 rounded-full transition-all duration-200",
                  i === carouselIndex
                    ? "bg-white w-5"
                    : "bg-white/50 hover:bg-white/70",
                )}
              />
            ))}
          </div>
        </div>
      )}

      {/* News ticker at bottom of hero - scrolls away with hero */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <NewsTicker variant="hero" />
      </div>
    </section>
  );
}

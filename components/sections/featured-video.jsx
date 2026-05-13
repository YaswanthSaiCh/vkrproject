"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { featuredVideo, images } from "@/lib/content";

export function FeaturedVideo() {
  const [open, setOpen] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const thumbnail = featuredVideo?.thumbnail || images.campus;
  const src = featuredVideo?.src;
  const title = featuredVideo?.title;
  const subtitle = featuredVideo?.subtitle;

  if (!thumbnail) return null;

  return (
    <section className="py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-4xl">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
              render={
              <button
                type="button"
                className="group relative block w-full aspect-video overflow-hidden rounded border border-border bg-muted [&>img]:object-cover"
                aria-label={`Play ${title || "video"}`}
              >
                <Image
                  src={thumbnail}
                  alt={title || "Video thumbnail"}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-white/90 text-primary transition-transform group-hover:scale-110">
                    <Play className="size-8 ml-1" fill="currentColor" />
                  </div>
                </div>
              </button>
              }
            />
            <DialogContent showCloseButton className="max-w-4xl p-0 overflow-hidden">
              <div className="aspect-video bg-black">
                {src && !videoError ? (
                  <video
                    src={src}
                    controls
                    autoPlay
                    className="h-full w-full"
                    onEnded={() => setOpen(false)}
                    onError={() => setVideoError(true)}
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="flex h-full items-center justify-center text-white/70">
                    <p>Video will be available soon. Add your video to public/videos/featured.mp4</p>
                  </div>
                )}
              </div>
              {(title || subtitle) && (
                <div className="p-4">
                  {title && <h3 className="font-semibold text-lg">{title}</h3>}
                  {subtitle && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {subtitle}
                    </p>
                  )}
                </div>
              )}
            </DialogContent>
          </Dialog>
          {(title || subtitle) && (
            <div className="mt-4 text-center">
              {title && (
                <h2 className="font-bold text-xl md:text-2xl">{title}</h2>
              )}
              {subtitle && (
                <p className="mt-2 text-muted-foreground">{subtitle}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

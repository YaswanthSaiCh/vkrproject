"use client";

import Link from "next/link";
import { FileText } from "lucide-react";
import { latestNews } from "@/lib/content";
import { cn } from "@/lib/utils";

export function NewsTicker({ variant = "default" }) {
  if (!latestNews?.length) return null;

  const items = [...latestNews, ...latestNews];
  const isHero = variant === "hero";

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes news-ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .news-ticker-track {
          overflow: hidden;
          mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }
        .news-ticker-inner {
          width: max-content;
          animation: news-ticker-scroll 35s linear infinite;
        }
        .news-ticker-inner:hover {
          animation-play-state: paused;
        }
      `}} />
      <div
        className={cn(
          "py-2 md:py-2.5",
          isHero
            ? "border-t border-white/20 bg-black/60 backdrop-blur-sm"
            : "border-b border-primary/30 bg-primary/5"
        )}
      >
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <div
              className={cn(
                "flex shrink-0 items-center gap-2 border-l-4 pl-3 sm:pl-4",
                isHero ? "border-l-white/80 text-white" : "border-l-primary border-primary"
              )}
            >
              <FileText className={cn("size-3.5 sm:size-4", isHero ? "text-white" : "text-primary")} />
              <span
                className={cn(
                  "text-[10px] sm:text-xs font-semibold uppercase tracking-widest",
                  isHero ? "text-white" : "text-primary"
                )}
              >
                Latest News
              </span>
            </div>
            <div className="news-ticker-track flex-1 min-w-0 w-full">
              <div className="news-ticker-inner flex items-center py-1">
                {items.flatMap((item, i) => [
                  <span key={`${item.title}-${i}`} className="shrink-0">
                    {item.href ? (
                      <Link
                        href={item.href}
                        className={cn(
                          "text-xs sm:text-sm whitespace-nowrap transition-colors duration-200",
                          isHero
                            ? "text-white/95 hover:text-white hover:underline"
                            : "text-foreground hover:text-primary hover:underline"
                        )}
                      >
                        {item.title}
                        {item.subtitle && (
                          <span className={isHero ? "text-white/70 ml-1" : "text-muted-foreground ml-1"}>
                            ({item.subtitle})
                          </span>
                        )}
                      </Link>
                    ) : (
                      <span className={cn("text-xs sm:text-sm whitespace-nowrap", isHero ? "text-white/95" : "text-foreground")}>
                        {item.title}
                        {item.subtitle && (
                          <span className={isHero ? "text-white/70 ml-1" : "text-muted-foreground ml-1"}>
                            ({item.subtitle})
                          </span>
                        )}
                      </span>
                    )}
                  </span>,
                  <span
                    key={`dot-${i}`}
                    className={cn("shrink-0 px-4 leading-none", isHero ? "text-white/40" : "text-muted-foreground/50")}
                    aria-hidden
                  >
                    •
                  </span>,
                ])}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

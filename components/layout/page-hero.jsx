import Image from "next/image";
import { cn } from "@/lib/utils";

export function PageHero({
  title,
  subtitle,
  size = "default",
  image,
  imageAlt = "Campus",
  logo,
  logoAlt = "",
  bannerImage,
  bannerAlt = "",
  className,
  children,
}) {
  const showBanner = !!bannerImage;

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        !image && !showBanner && "py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-primary/5",
        size === "large" && !image && !showBanner && "py-20 md:py-28",
        image && "h-[70vh] min-h-[70vh] w-full flex flex-col justify-center",
        className
      )}
    >
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50" />
        </>
      )}
      <div
        className={cn(
          "container relative z-10 mx-auto max-w-6xl px-4 animate-in fade-in duration-500 fill-mode-both",
          image && "text-white [&_p]:text-white/90"
        )}
      >
        {showBanner ? (
          <div className="flex flex-col md:flex-row md:items-center md:gap-12">
            <div className="flex-1">
              {title && (
                <h1
                  className={cn(
                    "font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl",
                    size === "large" && "md:text-4xl lg:text-5xl"
                  )}
                >
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="mt-3 text-muted-foreground max-w-2xl text-lg md:text-xl leading-relaxed">
                  {subtitle}
                </p>
              )}
              {children && (
                <div className="mt-6 flex flex-wrap gap-4">{children}</div>
              )}
            </div>
            <div className="relative mt-8 md:mt-0 w-full max-w-2xl aspect-video shrink-0">
              <Image
                src={bannerImage}
                alt={bannerAlt}
                fill
                className="object-contain rounded"
                priority
                sizes="(max-width: 768px) 100vw, 600px"
              />
            </div>
          </div>
        ) : (
          <div className="text-center">
            {logo && (
              <div className="flex justify-center mb-6">
                <Image
                  src={logo}
                  alt={logoAlt}
                  width={280}
                  height={100}
                  className="h-20 w-auto object-contain md:h-24 lg:h-28"
                  priority
                />
              </div>
            )}
            {title && (
              <h1
                className={cn(
                  "font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl",
                  size === "large" && "md:text-4xl lg:text-5xl"
                )}
              >
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-3 text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
                {subtitle}
              </p>
            )}
            {children && (
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                {children}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

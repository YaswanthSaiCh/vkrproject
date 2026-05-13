import { cn } from "@/lib/utils";

export function SectionHeading({ title, subtitle, label, className }) {
  return (
    <div className={cn("mb-8 md:mb-10 animate-in fade-in duration-300", className)}>
      {label && (
        <span className="block text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          {label}
        </span>
      )}
      <div className="h-1 w-12 bg-primary mb-4" aria-hidden />
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-muted-foreground max-w-2xl text-base md:text-lg leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

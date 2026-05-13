import { cn } from "@/lib/utils";

export function SectionContainer({
  children,
  variant = "default",
  className,
  ...props
}) {
  return (
    <section
      className={cn(
        "py-16 md:py-20 border-t border-border",
        variant === "muted" && "bg-muted/50",
        className
      )}
      {...props}
    >
      <div className="container mx-auto max-w-6xl px-4">{children}</div>
    </section>
  );
}

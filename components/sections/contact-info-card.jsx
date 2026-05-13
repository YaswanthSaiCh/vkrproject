import { cn } from "@/lib/utils";

export function ContactInfoCard({ icon: Icon, title, description, className }) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 py-3 border-b border-border last:border-0 transition-colors duration-200 hover:bg-muted/30 -mx-2 px-2",
        className
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center border border-primary/30 bg-primary/5 text-primary">
        <Icon className="size-5" />
      </div>
      <div>
        <h3 className="font-semibold text-sm">{title}</h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

import { ShieldCheck, Landmark, CircleCheck, Compass } from "lucide-react";
import { highlights } from "@/lib/content";
import { cn } from "@/lib/utils";

const iconMap = { Award: ShieldCheck, Briefcase: Landmark, CheckCircle: CircleCheck, MapPin: Compass };

export function HighlightsList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {highlights.map((item, i) => {
        const Icon = iconMap[item.icon] || ShieldCheck;
        const isLarge = i === 0 || i === 1;
        return (
          <div
            key={item.title}
            className={cn(
              "flex items-start gap-4 border-l-4 border-l-primary bg-muted/30 p-6 animate-in fade-in duration-500 fill-mode-both",
              isLarge ? "sm:col-span-1" : "sm:col-span-1",
              i === 1 && "delay-75",
              i === 2 && "delay-150",
              i === 3 && "delay-225"
            )}
          >
            <div className="flex size-12 shrink-0 items-center justify-center border border-primary/30 bg-primary/5 text-primary">
              <Icon className="size-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg md:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

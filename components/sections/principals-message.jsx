import Image from "next/image";
import { principalMessage, team } from "@/lib/content";

const principal = team?.find((t) => t.role === "Principal") || team?.[0];

export function PrincipalsMessage() {
  return (
    <div className="grid gap-8 md:grid-cols-3 md:items-center animate-in fade-in duration-500">
      <div className="relative aspect-square md:aspect-[4/5] overflow-hidden">
        {principal?.image && (
          <Image
            src={principal.image}
            alt={principal?.name || "Principal"}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        )}
      </div>
      <div className="md:col-span-2 border-l-4 border-primary pl-8">
        {principal && (
          <>
            <p className="font-bold text-xl md:text-2xl">
              {principal.name}
            </p>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
              {principal.role}
              {principal.degrees ? ", " + principal.degrees : ""}
            </p>
          </>
        )}
        <blockquote className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed italic">
          &ldquo;{principalMessage}&rdquo;
        </blockquote>
      </div>
    </div>
  );
}

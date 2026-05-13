"use client";

import Image from "next/image";

export function PlacementMarquee({ logos }) {
  if (!logos?.length) return null;

  return (
    <div className="marquee-track w-full py-6">
      <div className="marquee-inner-left flex flex-nowrap shrink-0 gap-12">
        {[...logos, ...logos].map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="flex shrink-0 items-center justify-center w-[120px] h-14"
          >
            <Image
              src={src}
              alt=""
              width={100}
              height={40}
              className="max-h-10 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-200"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

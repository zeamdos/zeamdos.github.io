import React from "react";
import { PixelStar } from "./PixelArt";

interface MarqueeBannerProps {
  items: string[];
  variant?: "cream" | "navy";
}

export function MarqueeBanner({
  items,
  variant = "cream",
}: MarqueeBannerProps) {
  const isCream = variant === "cream";
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`w-full overflow-hidden border-y-[3px] py-3 ${
        isCream
          ? "bg-[#FFF3DD] text-[#020E28] border-[#020E28]"
          : "bg-[#020E28] text-[#FFF3DD] border-[#FFF3DD]"
      }`}
    >
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center gap-10 shrink-0">
            <span className="font-pixel-title text-xs sm:text-base tracking-wider uppercase">
              {item}
            </span>
            <PixelStar className="w-4 h-4 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

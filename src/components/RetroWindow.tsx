import React from "react";

interface RetroWindowProps {
  title: string;
  variant?: "cream" | "navy";
  className?: string;
  children: React.ReactNode;
  headerRight?: React.ReactNode;
}

export function RetroWindow({
  title,
  variant = "cream",
  className = "",
  children,
  headerRight,
}: RetroWindowProps) {
  const isCream = variant === "cream";

  return (
    <div
      className={`${
        isCream ? "pixel-box-cream" : "pixel-box-navy"
      } flex flex-col overflow-hidden ${className}`}
    >
      {/* Clean OS Window Title Bar */}
      <div
        className={`flex items-center justify-between px-4 py-2.5 border-b-2 ${
          isCream
            ? "border-[#020E28] bg-[#020E28] text-[#FFF3DD]"
            : "border-[#FFF3DD] bg-[#FFF3DD] text-[#020E28]"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-block w-2.5 h-2.5 rounded-full border-2 border-current shrink-0" />
          <span className="font-pixel-ui text-xs sm:text-sm font-bold tracking-wider uppercase truncate">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {headerRight}
          <div className="flex items-center gap-1 ml-1 opacity-80" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full border border-current" />
            <span className="w-2.5 h-2.5 rounded-full border border-current" />
          </div>
        </div>
      </div>

      {/* Window Body */}
      <div className="p-6 sm:p-8 flex-1">{children}</div>
    </div>
  );
}

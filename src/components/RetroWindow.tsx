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
      } flex flex-col ${className}`}
    >
      {/* Window Title Bar */}
      <div
        className={`flex items-center justify-between px-4 py-2.5 border-b-[3px] ${
          isCream
            ? "border-[#020E28] bg-[#020E28] text-[#FFF3DD]"
            : "border-[#FFF3DD] bg-[#FFF3DD] text-[#020E28]"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-block w-3 h-3 shrink-0 border-2 border-current" />
          <span className="font-pixel-ui text-sm sm:text-base font-bold tracking-wider uppercase truncate">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {headerRight}
          <div className="flex items-center gap-1 ml-1" aria-hidden="true">
            <span className="w-5 h-5 flex items-center justify-center border-2 border-current font-pixel-ui text-xs leading-none">
              _
            </span>
            <span className="w-5 h-5 flex items-center justify-center border-2 border-current font-pixel-ui text-xs leading-none">
              □
            </span>
            <span className="w-5 h-5 flex items-center justify-center border-2 border-current font-pixel-ui text-xs leading-none">
              ×
            </span>
          </div>
        </div>
      </div>

      {/* Window Body */}
      <div className="p-5 sm:p-8 flex-1">{children}</div>
    </div>
  );
}

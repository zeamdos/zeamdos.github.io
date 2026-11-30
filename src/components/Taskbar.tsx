"use client";

import React, { useEffect, useState } from "react";
import { PixelHeart } from "./PixelArt";

const NAV_ITEMS = [
  { label: "HOME", href: "#top" },
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

export function Taskbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [timeStr, setTimeStr] = useState("00:00");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, "0");
      const mins = String(now.getMinutes()).padStart(2, "0");
      setTimeStr(`${hrs}:${mins}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t-[3px] border-[#020E28] bg-[#FFF3DD] text-[#020E28] px-4 sm:px-10 lg:px-16 py-2.5">
      <div className="w-full flex items-center justify-between gap-4 relative">
        {/* Start Button & Popup Menu */}
        <div className="relative">
          {menuOpen && (
            <div className="absolute bottom-14 left-0 w-64 pixel-box-cream p-2 z-50">
              <div className="bg-[#020E28] text-[#FFF3DD] px-3 py-2 mb-2 font-pixel-ui text-sm font-bold uppercase tracking-wider">
                NARDOS_OS // MENU
              </div>
              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="px-3 py-2 font-pixel-ui text-sm font-bold uppercase hover:bg-[#020E28] hover:text-[#FFF3DD] transition-colors border border-transparent hover:border-[#020E28]"
                  >
                    &gt; {item.label}
                  </a>
                ))}
              </nav>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="pixel-btn-cream px-4 py-1.5 flex items-center gap-2 font-pixel-title text-xs sm:text-sm cursor-pointer"
          >
            <PixelHeart className="w-4 h-4" />
            <span>START</span>
          </button>
        </div>

        {/* Quick Level Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-3">
          {NAV_ITEMS.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 font-pixel-ui text-xs sm:text-sm font-bold border-2 border-[#020E28] hover:bg-[#020E28] hover:text-[#FFF3DD] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* System Clock */}
        <div className="border-2 border-[#020E28] bg-[#020E28] text-[#FFF3DD] px-3.5 py-1.5 font-pixel-ui text-xs sm:text-sm font-bold tracking-widest">
          {timeStr}
        </div>
      </div>
    </div>
  );
}

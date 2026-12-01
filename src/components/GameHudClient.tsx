"use client";

import React, { useEffect, useState } from "react";

export function GameNavbar() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      setScrollPct(Math.min(100, Math.max(0, pct)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#020E28]/92 backdrop-blur-md border-b border-[#FFF3DD]/15">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
        <a
          href="#top"
          className="font-pixel-title text-xs sm:text-sm tracking-wide text-[#FFF3DD]"
        >
          NARDOS.DEV
        </a>

        <nav className="flex flex-wrap items-center gap-1 sm:gap-2">
          {[
            { label: "Profile", href: "#about" },
            { label: "Experience", href: "#experience" },
            { label: "Projects", href: "#projects" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 rounded-md font-pixel-title text-[10px] sm:text-xs text-[#FFF3DD]/85 hover:text-[#020E28] hover:bg-[#FFF3DD] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Subtle Scroll Progress Line */}
      <div className="w-full h-[2px] bg-[#FFF3DD]/10">
        <div
          className="h-full bg-[#FFF3DD] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>
    </header>
  );
}

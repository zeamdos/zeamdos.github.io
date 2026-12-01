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
          className="font-pixel-title text-xs sm:text-sm tracking-wide text-[#FFF3DD] flex items-center gap-2.5"
        >
          <span
            className="w-7 h-7 rounded-md border border-[#FFF3DD]/40 bg-[#FFF3DD] text-[#020E28] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" className="w-4 h-4 fill-current">
              <rect x="3" y="3" width="2" height="10" />
              <rect x="11" y="3" width="2" height="10" />
              <rect x="5" y="5" width="2" height="2" />
              <rect x="7" y="7" width="2" height="2" />
              <rect x="9" y="9" width="2" height="2" />
            </svg>
          </span>
          <span>NARDOS</span>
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
              className="px-3.5 py-1.5 rounded-md font-mono-tech text-xs sm:text-sm text-[#FFF3DD]/80 hover:text-[#020E28] hover:bg-[#FFF3DD] transition-colors"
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

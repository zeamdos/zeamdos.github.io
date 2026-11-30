import React from "react";

export function PixelStar({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <rect x="7" y="1" width="2" height="2" />
      <rect x="7" y="3" width="2" height="2" />
      <rect x="5" y="5" width="6" height="2" />
      <rect x="1" y="7" width="14" height="2" />
      <rect x="3" y="9" width="10" height="2" />
      <rect x="5" y="11" width="6" height="2" />
      <rect x="3" y="13" width="3" height="2" />
      <rect x="10" y="13" width="3" height="2" />
    </svg>
  );
}

export function PixelHeart({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="3" width="4" height="2" />
      <rect x="10" y="3" width="4" height="2" />
      <rect x="1" y="5" width="6" height="3" />
      <rect x="9" y="5" width="6" height="3" />
      <rect x="2" y="8" width="12" height="2" />
      <rect x="4" y="10" width="8" height="2" />
      <rect x="6" y="12" width="4" height="2" />
      <rect x="7" y="14" width="2" height="1" />
    </svg>
  );
}

export function PixelCursor({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="1" width="2" height="12" />
      <rect x="4" y="3" width="2" height="9" />
      <rect x="6" y="5" width="2" height="6" />
      <rect x="8" y="7" width="2" height="3" />
      <rect x="10" y="9" width="2" height="2" />
      <rect x="6" y="11" width="2" height="3" />
      <rect x="8" y="13" width="2" height="2" />
    </svg>
  );
}

export function PixelTerminalIcon({
  className = "w-6 h-6",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="2" width="14" height="2" />
      <rect x="1" y="12" width="14" height="2" />
      <rect x="1" y="4" width="2" height="8" />
      <rect x="13" y="4" width="2" height="8" />
      <rect x="4" y="6" width="2" height="2" />
      <rect x="6" y="8" width="2" height="2" />
      <rect x="4" y="10" width="2" height="1" />
      <rect x="9" y="10" width="3" height="1" />
    </svg>
  );
}

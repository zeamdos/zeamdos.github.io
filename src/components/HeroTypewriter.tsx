"use client";

import React, { useEffect, useState } from "react";

const PHRASES = [
  "Hello, I'm Nardos Regassa.",
  "I'm a Full Stack Engineer.",
  "I build fast, scalable web apps.",
];

export function HeroTypewriter() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 55);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 30);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setPhraseIdx((p) => (p + 1) % PHRASES.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx]);

  const text = PHRASES[phraseIdx].slice(0, charIdx);

  return (
    <div className="min-h-[4.5rem] sm:min-h-[5.5rem] flex items-center">
      <h1 className="font-pixel-title text-2xl sm:text-4xl lg:text-5xl leading-snug tracking-tight text-[#FFF3DD]">
        <span>{text}</span>
        <span className="inline-block w-3.5 sm:w-5 h-7 sm:h-11 bg-[#FFF3DD] ml-2 align-middle animate-pixel-blink" />
      </h1>
    </div>
  );
}

"use client";

import React, { useEffect, useRef } from "react";

interface GameCanvasBgProps {
  dotColor?: string;
  count?: number;
}

export function GameCanvasBg({
  dotColor = "#FFF3DD",
  count = 75,
}: GameCanvasBgProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    interface Pixel {
      x: number;
      y: number;
      size: number;
      speedY: number;
      alpha: number;
      twinkleSpeed: number;
      phase: number;
    }

    const pixels: Pixel[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resize();

    for (let i = 0; i < count; i++) {
      const r = Math.random();
      pixels.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: r > 0.85 ? 6 : r > 0.45 ? 4 : 3,
        speedY: 0.25 + Math.random() * 0.45,
        alpha: 0.28 + Math.random() * 0.4,
        twinkleSpeed: 0.02 + Math.random() * 0.03,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of pixels) {
        p.y -= p.speedY;
        p.phase += p.twinkleSpeed;
        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        const a = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
        ctx.globalAlpha = a;
        ctx.fillStyle = dotColor;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [dotColor, count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  );
}

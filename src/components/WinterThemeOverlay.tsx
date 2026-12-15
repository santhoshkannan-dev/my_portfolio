import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useWinterTheme } from "@/context/winterThemeStore";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  swayOffset: number;
  swaySpeed: number;
  opacity: number;
  isCyanTint: boolean;
}

const FESTIVE_BULBS = [
  { color: "#34d399", glow: "rgba(52, 211, 153, 0.55)" }, // Emerald
  { color: "#22d3ee", glow: "rgba(34, 211, 238, 0.55)" }, // Icy Cyan
  { color: "#f87171", glow: "rgba(248, 113, 113, 0.55)" }, // Cranberry Red
  { color: "#fbbf24", glow: "rgba(251, 191, 36, 0.55)" }, // Warm Gold
];

const WinterThemeOverlay: React.FC = () => {
  const { isWinterMode } = useWinterTheme();
  const { theme, resolvedTheme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? (resolvedTheme || theme) !== "light" : true;

  useEffect(() => {
    if (!isWinterMode) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const createFlake = (randomY = true): Snowflake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      radius: 1.1 + Math.random() * 2.4,
      speedY: 0.35 + Math.random() * 0.85,
      speedX: (Math.random() - 0.5) * 0.25,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.015,
      opacity: 0.25 + Math.random() * 0.55,
      isCyanTint: Math.random() > 0.72,
    });

    const getTargetCount = () => {
      if (width < 640) return 26;
      if (width < 1024) return 40;
      return 58;
    };

    let flakes: Snowflake[] = [];

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetCount();
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(true));
        }
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    resizeCanvas();

    const drawStaticFlakes = () => {
      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        if (isDark) {
          ctx.fillStyle = flake.isCyanTint
            ? `rgba(165, 243, 252, ${flake.opacity * 0.85})`
            : `rgba(255, 255, 255, ${flake.opacity * 0.85})`;
        } else {
          ctx.fillStyle = flake.isCyanTint
            ? `rgba(8, 145, 178, ${flake.opacity * 0.45})`
            : `rgba(100, 116, 139, ${flake.opacity * 0.35})`;
        }
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawStaticFlakes();
    }

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      if (document.hidden || prefersReducedMotion) return;

      const deltaMs = Math.min(now - lastTime, 50);
      lastTime = now;
      const step = deltaMs / 16.667;

      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.swayOffset += flake.swaySpeed * step;
        flake.y += flake.speedY * step;
        flake.x += (flake.speedX + Math.sin(flake.swayOffset) * 0.28) * step;

        if (flake.y > height + 8) {
          flake.y = -8;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 8) flake.x = -8;
        if (flake.x < -8) flake.x = width + 8;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        if (isDark) {
          ctx.fillStyle = flake.isCyanTint
            ? `rgba(165, 243, 252, ${flake.opacity})`
            : `rgba(255, 255, 255, ${flake.opacity})`;
        } else {
          ctx.fillStyle = flake.isCyanTint
            ? `rgba(8, 145, 178, ${flake.opacity * 0.5})`
            : `rgba(148, 163, 184, ${flake.opacity * 0.5})`;
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!prefersReducedMotion && !document.hidden && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        stopLoop();
        drawStaticFlakes();
      } else {
        startLoop();
      }
    };

    const handleResize = () => {
      resizeCanvas();
      if (prefersReducedMotion) {
        drawStaticFlakes();
      }
    };

    startLoop();
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stopLoop();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [isWinterMode, isDark]);

  if (!isWinterMode) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-[15]"
      aria-hidden="true"
    >
      {/* Subtle Top Frost Shimmer & Delicate Holiday Fairy Lights */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400/30 via-emerald-400/40 to-cyan-400/30 opacity-80" />
      <div className="hidden sm:flex justify-between items-start px-6 md:px-14 w-full max-w-[1600px] mx-auto opacity-75">
        {Array.from({ length: 16 }).map((_, idx) => {
          const bulb = FESTIVE_BULBS[idx % FESTIVE_BULBS.length];
          const delay = `${(idx * 0.35) % 2.4}s`;
          return (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-[1px] h-1.5 bg-zinc-500/40" />
              <span
                className="winter-fairy-bulb w-1.5 h-2 rounded-full"
                style={{
                  backgroundColor: bulb.color,
                  boxShadow: `0 0 8px 1px ${bulb.glow}`,
                  animationDelay: delay,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Lightweight 2D Canvas Snowfall */}
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};

export default WinterThemeOverlay;

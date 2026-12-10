"use client";

import { useRef, type ReactNode } from "react";

/**
 * Holds its child at a slight 3D angle and lets it follow the pointer a little.
 * Touch and reduced-motion visitors get the resting angle only.
 */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      box.style.setProperty("--ry", `${-14 + x * 16}deg`);
      box.style.setProperty("--rx", `${6 - y * 10}deg`);
    });
  };
  const leave = () => {
    cancelAnimationFrame(frame.current);
    el.current?.style.removeProperty("--ry");
    el.current?.style.removeProperty("--rx");
  };

  return (
    <div className={`[perspective:1400px] ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <div ref={el} className="tilt">
        {children}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { AnimationItem } from "lottie-web";
import { giftKeys, type GiftKey } from "@/i18n/dict";
import { mount, prefersReducedMotion } from "./lottie";

/**
 * Six of the app's gift animations on lit plinths. One at a time takes the spotlight and plays;
 * the rest hold still on a frame from their middle. Hover, focus or tap moves the spotlight.
 */
export function GiftStage({ names }: { names: Record<GiftKey, string> }) {
  const root = useRef<HTMLDivElement>(null);
  const boxes = useRef<(HTMLElement | null)[]>([]);
  const anims = useRef<(AnimationItem | null)[]>([]);
  const [ready, setReady] = useState(false);
  const [spot, setSpot] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useRef(false);

  // Load every animation once the stage is near the viewport.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    reduced.current = prefersReducedMotion();
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        giftKeys.forEach(async (g, i) => {
          const box = boxes.current[i];
          if (!box) return;
          try {
            const a = await mount(box, g, { autoplay: false, loop: false });
            if (cancelled) return a.destroy();
            anims.current[i] = a;
            const rest = () => a.goToAndStop(Math.floor(a.totalFrames * 0.55), true);
            if (a.isLoaded) rest();
            else a.addEventListener("DOMLoaded", rest);
            if (i === giftKeys.length - 1) setReady(true);
          } catch {
            /* a missing file leaves its plinth empty */
          }
        });
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      anims.current.forEach((a) => a?.destroy());
      anims.current = [];
    };
  }, []);

  // Play the spotlit gift; park the others.
  useEffect(() => {
    if (!ready) return;
    anims.current.forEach((a, i) => {
      if (!a) return;
      if (i === spot && !(reduced.current && !held)) a.goToAndPlay(0, true);
      else a.goToAndStop(Math.floor(a.totalFrames * 0.55), true);
    });
  }, [spot, ready, held]);

  // Move the spotlight along when the current gift finishes, unless a visitor picked one.
  useEffect(() => {
    if (!ready || held || reduced.current) return;
    const a = anims.current[spot];
    const next = () => setSpot((s) => (s + 1) % giftKeys.length);
    if (!a) {
      const id = window.setTimeout(next, 2500);
      return () => window.clearTimeout(id);
    }
    a.addEventListener("complete", next);
    return () => a.removeEventListener("complete", next);
  }, [spot, ready, held]);

  const pick = (i: number) => {
    setHeld(true);
    if (i === spot) anims.current[i]?.goToAndPlay(0, true);
    else setSpot(i);
  };

  return (
    <div ref={root} className="grid grid-cols-3 gap-x-3 gap-y-6" onMouseLeave={() => setHeld(false)}>
      {giftKeys.map((g, i) => {
        const on = i === spot;
        return (
          <button
            key={g}
            type="button"
            onClick={() => pick(i)}
            onMouseEnter={() => pick(i)}
            onFocus={() => pick(i)}
            onBlur={() => setHeld(false)}
            aria-pressed={on}
            className="group flex flex-col items-center rounded-2xl outline-offset-4"
          >
            <span className="relative flex aspect-square w-full items-end justify-center">
              <span className={`plinth absolute inset-x-0 bottom-0 h-1/3 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-40"}`} />
              <span
                ref={(el) => {
                  boxes.current[i] = el;
                }}
                className={`relative h-full w-full transition duration-500 ${on ? "scale-110" : "scale-90 opacity-70 group-hover:opacity-100"}`}
                aria-hidden="true"
              />
            </span>
            <span className={`mt-2 text-sm transition ${on ? "font-semibold text-gold" : "text-white/55"}`}>{names[g]}</span>
          </button>
        );
      })}
    </div>
  );
}

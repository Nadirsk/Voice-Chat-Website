"use client";

import type { AnimationItem } from "lottie-web";

type Player = typeof import("lottie-web/build/player/lottie_light").default;

let player: Promise<Player> | null = null;

/** The light SVG build of lottie-web (no expressions), fetched only when an animation is first needed. */
export function loadPlayer(): Promise<Player> {
  player ??= import("lottie-web/build/player/lottie_light").then((m) => m.default);
  return player;
}

const json = new Map<string, Promise<unknown>>();

/** Animation JSON, fetched once per file and shared by every component that plays it. */
export function loadData(name: string): Promise<unknown> {
  let p = json.get(name);
  if (!p) {
    p = fetch(`/lottie/${name}.json`).then((r) => {
      if (!r.ok) throw new Error(`lottie ${name}: ${r.status}`);
      return r.json();
    });
    json.set(name, p);
  }
  return p;
}

export async function mount(
  container: HTMLElement,
  name: string,
  opts: { loop?: boolean; autoplay?: boolean } = {},
): Promise<AnimationItem> {
  const [lottie, animationData] = await Promise.all([loadPlayer(), loadData(name)]);
  return lottie.loadAnimation({
    container,
    renderer: "svg",
    loop: opts.loop ?? false,
    autoplay: opts.autoplay ?? true,
    // Each mount needs its own copy: lottie mutates the data it is given.
    animationData: structuredClone(animationData),
    rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: true },
  });
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Phones only: once the hero has scrolled away, a slim install bar sits in the thumb zone.
 * It steps aside again while the footer (which has its own links) is on screen.
 */
export function StickyInstall({ text, button, href }: { text: string; button: string; href: string }) {
  const [heroGone, setHeroGone] = useState(false);
  const [footerOn, setFooterOn] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const footer = document.querySelector("footer");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setHeroGone(!e.isIntersecting);
        if (e.target === footer) setFooterOn(e.isIntersecting);
      }
    });
    if (hero) io.observe(hero);
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, []);

  const show = heroGone && !footerOn;
  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 transition duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3 rounded-2xl border border-gold/30 bg-wine/95 p-2.5 shadow-[0_12px_40px_-8px_rgb(0_0_0/0.8)] backdrop-blur-md">
        <Image src="/brand/logo.png" alt="" width={40} height={40} className="rounded-xl" />
        <p className="min-w-0 flex-1 truncate text-sm font-medium text-cream">{text}</p>
        <a href={href} rel="noopener" tabIndex={show ? 0 : -1} className="btn-gold shrink-0 rounded-xl px-5 py-2.5 text-sm font-bold">
          {button}
        </a>
      </div>
    </div>
  );
}

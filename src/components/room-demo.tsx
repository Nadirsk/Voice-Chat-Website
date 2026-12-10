"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AnimationItem } from "lottie-web";
import { giftKeys, type GiftKey } from "@/i18n/dict";
import { mount, prefersReducedMotion } from "./lottie";

type Strings = {
  hint: string;
  you: string;
  sent: string;
  sendLabel: string;
  caption: string;
  seatLabel: string;
};

const SEATS = 8;
/** Seats 1–3 are taken by other guests in the demo; seat 1 is the VIP seat. */
const TAKEN = new Set([1, 2, 3]);

/**
 * The real room screen with working seats and a gift tray. Tap an empty seat to sit, tap your
 * seat to stand up, tap a gift to play it over the room, as it plays in the app.
 */
export function RoomDemo({ t, names }: { t: Strings; names: Record<GiftKey, string> }) {
  const [mySeat, setMySeat] = useState<number | null>(null);
  const [speaking, setSpeaking] = useState(3);
  const [chat, setChat] = useState<{ id: number; text: string }[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const current = useRef<AnimationItem | null>(null);
  const chatId = useRef(0);

  // Whoever holds the mic changes every couple of seconds, like a live room.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const occupied = () => [...TAKEN, ...(mySeat ? [mySeat] : [])];
    const id = window.setInterval(() => {
      const list = occupied();
      setSpeaking((s) => list[(list.indexOf(s) + 1) % list.length] ?? list[0]);
    }, 2400);
    return () => window.clearInterval(id);
  }, [mySeat]);

  const play = useCallback(async (gift: GiftKey) => {
    const host = stage.current;
    if (!host) return;
    current.current?.destroy();
    host.replaceChildren();
    const box = document.createElement("div");
    box.className = "h-full w-full";
    host.appendChild(box);
    try {
      const anim = await mount(box, gift);
      current.current = anim;
      anim.addEventListener("complete", () => {
        if (current.current === anim) {
          anim.destroy();
          current.current = null;
          box.remove();
        }
      });
    } catch {
      box.remove();
    }
  }, []);

  const send = (gift: GiftKey) => {
    void play(gift);
    const id = ++chatId.current;
    setChat((c) => [...c.slice(-2), { id, text: t.sent.replace("{gift}", names[gift]) }]);
  };

  // Play one gift by itself the first time the room scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          void play("rose-bouquet");
        }
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  useEffect(() => () => current.current?.destroy(), []);

  const tapSeat = (n: number) => {
    if (TAKEN.has(n)) return;
    setMySeat((s) => (s === n ? null : n));
  };

  return (
    <figure ref={root} className="relative">
      <div className="relative" dir="ltr">
        <div className="rounded-[2.2rem] border border-gold/50 bg-black p-[7px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.9),0_0_0_6px_rgb(242_195_91/0.06)]">
          <div className="relative overflow-hidden rounded-[1.8rem]">
            <Image src="/screens/room.webp" alt="" width={720} height={1514} className="h-auto w-full" sizes="(min-width: 768px) 360px, 288px" />

            {/* seats */}
            <div className="absolute inset-x-[14%] top-[13%] grid grid-cols-4 gap-x-[5%] gap-y-1">
              {Array.from({ length: SEATS }, (_, i) => i + 1).map((n) => {
                const taken = TAKEN.has(n);
                const mine = mySeat === n;
                const filled = taken || mine;
                const label = mine ? t.you : t.seatLabel.replace("{n}", String(n));
                return (
                  <div key={n} className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => tapSeat(n)}
                      disabled={taken}
                      aria-pressed={mine}
                      aria-label={label}
                      className="group relative aspect-square w-full rounded-full disabled:cursor-default"
                    >
                      {speaking === n && filled ? <span className="absolute inset-0 animate-ping rounded-full bg-gold/45" /> : null}
                      <span
                        className={`relative flex h-full w-full items-center justify-center rounded-full border transition ${
                          mine
                            ? "border-2 border-gold bg-black/40 shadow-[0_0_16px_rgb(242_195_91/0.7)]"
                            : filled
                              ? "border-gold bg-black/30"
                              : "border-white/40 bg-[#4d2242]/60 group-hover:border-gold group-hover:bg-[#6a2d59]/70"
                        }`}
                      >
                        {filled ? (
                          <Image src="/art/avatar.webp" alt="" width={64} height={64} className="h-[88%] w-[88%] rounded-full" />
                        ) : (
                          <Image src="/art/seat.svg" alt="" width={20} height={22} className="w-[42%] opacity-80" />
                        )}
                      </span>
                      {n === 1 ? (
                        <Image
                          src="/art/frame-vip8.webp"
                          alt=""
                          width={120}
                          height={120}
                          className="pointer-events-none absolute left-1/2 top-1/2 w-[165%] max-w-none -translate-x-1/2 -translate-y-1/2"
                        />
                      ) : null}
                    </button>
                    <span className={`mt-1 hidden text-xs font-semibold sm:block ${mine ? "text-gold" : "text-white/80"}`}>
                      {mine ? t.you : n === 1 ? "VIP" : n}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* "You sent …" lines, styled like the room chat */}
            <div className="pointer-events-none absolute inset-x-[5%] bottom-[17%] flex flex-col items-start gap-1.5" aria-live="polite">
              {chat.map((c) => (
                <p key={c.id} className="chat-in rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-gold backdrop-blur-sm sm:text-sm">
                  {c.text}
                </p>
              ))}
            </div>

            {/* gift animations play over the whole screen, like the app */}
            <div ref={stage} className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center" aria-hidden="true" />
          </div>
        </div>
      </div>

      <p className="mt-5 text-center text-sm text-white/60">{t.hint}</p>
      <div role="group" aria-label={t.sendLabel} className="mt-3 flex flex-wrap justify-center gap-2">
        {giftKeys.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => send(g)}
            className="flex items-center gap-1.5 rounded-full border border-gold/35 bg-ink/70 px-3.5 py-2 text-sm text-cream transition hover:border-gold hover:bg-oxblood active:scale-95"
          >
            <GiftIcon />
            {names[g]}
          </button>
        ))}
      </div>
      <figcaption className="mt-4 text-center text-xs text-white/40">{t.caption}</figcaption>
    </figure>
  );
}

function GiftIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 7h-2.2A3 3 0 0 0 12 3.8 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h.5v7.5A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5V12h.5a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1Zm-5-2a1 1 0 1 1 0 2h-2a2.5 2.5 0 0 1 2-2Zm-6 0a2.5 2.5 0 0 1 2 2H9a1 1 0 1 1 0-2Zm2 14H6.5v-7H11Zm0-9H5V9h6Zm6.5 9H13v-7h4.5ZM19 10h-6V9h6Z"
      />
    </svg>
  );
}

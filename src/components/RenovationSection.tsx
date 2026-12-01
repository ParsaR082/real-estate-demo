"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { RENOVATION_PAIRS } from "@/data/siteData";

export function RenovationSection() {
  const [activeRoomId, setActiveRoomId] = useState<string>(
    RENOVATION_PAIRS[0].id
  );
  const [percent, setPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const activePair =
    RENOVATION_PAIRS.find((p) => p.id === activeRoomId) ?? RENOVATION_PAIRS[0];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(0, Math.min(100, Math.round(raw))));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPercent((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPercent((p) => Math.min(100, p + step));
    }
  };

  return (
    <section
      id="renovation"
      className="scroll-mt-24 border-y hairline bg-mist-deep"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <div
          className="reveal max-w-2xl"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="eyebrow">۰۴ — پتانسیل بازسازی و طراحی داخلی</p>
          <h2 className="mt-5 text-balance text-display font-display font-light">
            بکشید و ببینید این فضا{" "}
            <em className="italic text-mist-brass-bright">چگونه</em> متحول
            می‌شود.
          </h2>
          <p className="mt-5 text-pretty leading-body text-mist-ivory/65">
            برای واحدهای ارزشمند اما قدیمی در محله‌های ممتاز، اسلایدر مقایسه
            قبل و بعد به خریدار نشان می‌دهد همان سالن و همان نور طبیعی پس از
            بازسازی چه شکوهی خواهد داشت.
          </p>
        </div>

        <div
          className="reveal-media mt-12"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <div
            ref={containerRef}
            dir="ltr"
            role="slider"
            tabIndex={0}
            aria-label={`مقایسه وضعیت فعلی و حالت بازسازی‌شده برای ${activePair.room}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-valuetext={`${percent}% بازسازی‌شده`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onKeyDown}
            className="group relative w-full cursor-ew-resize touch-none select-none overflow-hidden bg-mist-surface rounded-[2px] border hairline aspect-[3/2]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePair.before}
              alt={`${activePair.room} در وضعیت فعلی پیش از بازسازی`}
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePair.after}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-px bg-mist-ivory/80"
              style={{ left: `${percent}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full glass-chip">
                <span className="font-mono text-[13px] tracking-tight text-mist-ivory/90">
                  ⇔
                </span>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 rounded-full glass-chip px-3 py-1 font-mono text-[11px] text-mist-ivory/90"
            >
              طرح بازسازی‌شده
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 rounded-full glass-chip px-3 py-1 font-mono text-[11px] text-mist-ivory/90"
            >
              وضعیت فعلی
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {RENOVATION_PAIRS.map((pair) => {
            const isActive = pair.id === activePair.id;
            return (
              <button
                key={pair.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveRoomId(pair.id)}
                className={`rounded-full border px-4 py-2 font-mono text-[12px] transition-colors ${
                  isActive
                    ? "border-mist-brass/60 bg-mist-surface text-mist-brass"
                    : "hairline text-mist-ivory/60 hover:text-mist-ivory"
                }`}
              >
                {pair.room}
              </button>
            );
          })}
        </div>

        <div
          className="reveal mt-10"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
        >
          <p className="text-pretty text-sm leading-body text-mist-ivory/55">
            مالک ارزش واقعی ملک خود را نشان می‌دهد و خریدار با اطمینان از
            نتیجه نهایی تصمیم می‌گیرد.{" "}
            <a
              href="https://proposals.deepmist.ai/pedralbes"
              target="_blank"
              rel="noopener noreferrer"
              className="link-wipe font-medium text-mist-brass transition-colors hover:text-mist-brass-bright"
            >
              مشاهده نمونه کامل پروژه ↖
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

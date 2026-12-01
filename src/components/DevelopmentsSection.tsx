"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CONSTRUCTION_SEQUENCE, DEVELOPMENT_PILLARS } from "@/data/siteData";

function toPersianDigits(num: string | number) {
  return String(num).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

export function DevelopmentsSection() {
  const [frame, setFrame] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map());

  const activePhaseIndex = CONSTRUCTION_SEQUENCE.phases.reduce(
    (acc, phase, idx) => (frame >= phase.from ? idx : acc),
    0
  );
  const activePhase = CONSTRUCTION_SEQUENCE.phases[activePhaseIndex];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size: "sm" | "lg" = window.innerWidth < 768 ? "sm" : "lg";
    let cancelled = false;

    const drawImg = (img: HTMLImageElement) => {
      if (cancelled || !img.complete || img.naturalWidth === 0) return;
      if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    const cached = cacheRef.current.get(frame);
    if (cached && cached.complete) {
      drawImg(cached);
    } else {
      const img = new window.Image();
      img.src = CONSTRUCTION_SEQUENCE.src(frame, size);
      img.onload = () => {
        cacheRef.current.set(frame, img);
        drawImg(img);
      };
    }

    for (let offset = -4; offset <= 8; offset++) {
      const target = frame + offset;
      if (
        target >= 0 &&
        target < CONSTRUCTION_SEQUENCE.frameCount &&
        !cacheRef.current.has(target)
      ) {
        const pre = new window.Image();
        pre.src = CONSTRUCTION_SEQUENCE.src(target, size);
        cacheRef.current.set(target, pre);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [frame]);

  const frameNumberFormatted = toPersianDigits(
    String(frame + 1).padStart(3, "0")
  );
  const frameTotalFormatted = toPersianDigits(CONSTRUCTION_SEQUENCE.frameCount);

  return (
    <section
      id="developments"
      className="scroll-mt-24 border-y hairline bg-mist-deep"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <div
          className="reveal max-w-2xl"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="eyebrow">۰۲ — پروژه‌های نوساز و پیش‌فروش</p>
          <h2 className="mt-5 text-balance text-display font-display font-light">
            از نخستین گام تا تحویل{" "}
            <em className="italic text-mist-brass-bright">آخرین</em> کلید.
          </h2>
          <p className="mt-5 text-pretty leading-body text-mist-ivory/65">
            در پروژه‌های نوساز، تمام مراحل ساخت فریم‌به‌فریم روایت می‌شود تا
            خریدار با اطمینان کامل سرمایه‌گذاری کند. اسلایدر زیر را بکشید و روند
            تکمیل مجموعه مسکونی باغ‌ویلایی کرائن‌هوف را ببینید.
          </p>
        </div>

        <div
          className="reveal-media mt-14"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <div className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
            <div className="relative aspect-video">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONSTRUCTION_SEQUENCE.src(frame, "lg")}
                srcSet={`${CONSTRUCTION_SEQUENCE.src(frame, "sm")} 720w, ${CONSTRUCTION_SEQUENCE.src(frame, "lg")} 1440w`}
                sizes="(min-width: 1152px) 1104px, 100vw"
                alt={CONSTRUCTION_SEQUENCE.alt}
                width={1440}
                height={810}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-5 flex items-baseline gap-3 rounded-full glass-chip px-3.5 py-1.5 font-mono text-[11px] text-mist-ivory/90 sm:left-6 sm:top-6"
              >
                <span className="text-mist-brass-bright">
                  {activePhase.label}
                </span>
                <span className="tabular-nums">
                  {frameNumberFormatted} / {frameTotalFormatted}
                </span>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-mist-black/80 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:gap-3 sm:p-6">
                <input
                  type="range"
                  min={0}
                  max={CONSTRUCTION_SEQUENCE.frameCount - 1}
                  value={frame}
                  onChange={(e) => setFrame(Number(e.target.value))}
                  aria-label="روند پیشرفت ساخت"
                  aria-valuetext={`${activePhase.label}، فریم ${frame + 1} از ${CONSTRUCTION_SEQUENCE.frameCount}`}
                  className="w-full accent-mist-brass sm:max-w-lg"
                />
                <div className="-mx-2 flex max-w-lg flex-wrap justify-between gap-x-2 gap-y-1">
                  {CONSTRUCTION_SEQUENCE.phases.map((phase, idx) => {
                    const isActive = idx === activePhaseIndex;
                    return (
                      <button
                        key={phase.label}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setFrame(phase.from)}
                        className={`min-h-6 px-2 py-1 font-mono text-[11px] transition-colors ${
                          isActive
                            ? "text-mist-brass-bright"
                            : "text-mist-ivory/55 hover:text-mist-ivory"
                        }`}
                      >
                        {phase.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="reveal mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-4"
          style={{ "--reveal-delay": "90ms" } as CSSProperties}
        >
          <div>
            <p className="font-mono text-[11px] text-mist-ivory/55">
              بلوار ارتش · ۸ آپارتمان و ۱۴ واحد باغ‌ویلایی
            </p>
            <h3 className="mt-2 text-lg font-medium tracking-[-0.01em]">
              مجموعه مسکونی کرائن‌هوف
            </h3>
            <p className="mt-1 font-mono text-[11px] text-mist-brass">
              فروش انحصاری عمارت دیپ‌میست
            </p>
          </div>
          <a
            href="https://proposals.deepmist.ai/creanhof"
            target="_blank"
            rel="noopener noreferrer"
            data-track="cta_open_creanhof"
            className="link-wipe text-sm font-medium text-mist-brass transition-colors hover:text-mist-brass-bright"
          >
            مشاهده صفحه اختصاصی پروژه ↖
          </a>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-10 border-t hairline pt-10 sm:grid-cols-3">
          {DEVELOPMENT_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.eyebrow}
              className="reveal"
              style={{ "--reveal-delay": `${idx * 90}ms` } as CSSProperties}
            >
              <p className="font-mono text-[11px] text-mist-brass">
                {pillar.eyebrow}
              </p>
              <h3 className="mt-3 text-base font-medium">{pillar.title}</h3>
              <p className="mt-2.5 text-pretty text-sm leading-body text-mist-ivory/60">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

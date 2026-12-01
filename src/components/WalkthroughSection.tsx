"use client";

import { useState, type CSSProperties } from "react";
import { WALKTHROUGH_DEMO } from "@/data/siteData";

export function WalkthroughSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="walkthrough" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <div
          className="reveal max-w-2xl"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="eyebrow">۰۳ — تور سه‌بعدی و ویدئویی</p>
          <h2 className="mt-5 text-balance text-display font-display font-light">
            گردش سینمایی در ملک،{" "}
            <em className="italic text-mist-brass-bright">پیش از</em> بازدید
            حضوری.
          </h2>
          <p className="mt-5 text-pretty leading-body text-mist-ivory/65">
            از مسیر ورودی تا حیاط و تراس استخر؛ ملک را به‌صورت بازسازی‌شده
            سه‌بعدی با نورپردازی دقیق و حرکت پیوسته دوربین تجربه کنید تا حس واقعی
            فضا پیش از حضور در محل منتقل شود.
          </p>
        </div>

        <div
          className="reveal-media mt-14"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <div className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
            <div className="relative aspect-video">
              {playing ? (
                <video
                  src={WALKTHROUGH_DEMO.videoHd}
                  poster={WALKTHROUGH_DEMO.poster}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={WALKTHROUGH_DEMO.poster}
                    srcSet={`${WALKTHROUGH_DEMO.posterSmall} 960w, ${WALKTHROUGH_DEMO.poster} 1920w`}
                    sizes="(min-width: 1152px) 1104px, 100vw"
                    alt={WALKTHROUGH_DEMO.posterAlt}
                    width={1920}
                    height={1080}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-mist-black/10" />
                  <button
                    type="button"
                    data-track="play_walkthrough"
                    onClick={() => setPlaying(true)}
                    aria-label="پخش تور سه‌بعدی ۵۱ ثانیه‌ای ویلا آناهید"
                    className="group absolute inset-0 flex flex-col items-center justify-center gap-5 text-mist-ivory outline-none"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-20 w-20 items-center justify-center rounded-full border border-mist-ivory/70 bg-mist-black/35 backdrop-blur-sm transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:border-mist-brass-bright group-hover:bg-mist-black/55 group-focus-visible:border-mist-brass-bright group-focus-visible:ring-2 group-focus-visible:ring-mist-brass-bright group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-mist-black/60"
                    >
                      <svg
                        width="22"
                        height="24"
                        viewBox="0 0 22 24"
                        fill="currentColor"
                      >
                        <path d="M2 1.5v21l18-10.5z" />
                      </svg>
                    </span>
                    <span className="glass-chip rounded-full px-4 py-2 font-mono text-[11px]">
                      تماشای تور ۵۱ ثانیه‌ای
                    </span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div
          className="reveal mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2"
          style={{ "--reveal-delay": "90ms" } as CSSProperties}
        >
          <p className="font-mono text-[11px] text-mist-ivory/55">
            {WALKTHROUGH_DEMO.title}، {WALKTHROUGH_DEMO.city} · شبیه‌سازی
            سه‌بعدی دقیق بر اساس نقشه‌های معماری و عکس‌های واقعی ملک.
          </p>
          <p className="font-mono text-[11px] text-mist-ivory/40">
            ۵۱ ثانیه · کیفیت ۱۰۸۰p · ۶۰ فریم
          </p>
        </div>

        <div className="mt-14 grid gap-10 border-t hairline pt-10 lg:grid-cols-12 lg:gap-16">
          <div
            className="reveal lg:col-span-7"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <h3 className="font-mono text-[11px] font-normal text-mist-brass">
              چرا این تور ارزشمند است؟
            </h3>
            <p className="mt-3 text-pretty text-sm leading-body text-mist-ivory/60">
              در پروژه‌ها و ویلاهای خاص، عکس‌های پراکنده نمی‌توانند تناسب فضاها،
              ارتباط تراس با سالن، نورپردازی شبانه استخر و حس حضور در محوطه را
              منتقل کنند. ما این مسیر پیوسته را با مدل‌سازی دقیق و حرکت نرم
              دوربین می‌سازیم تا خریدار پیش از رزرو بازدید، ارتباط عمیقی با فضا
              برقرار کند.
            </p>
          </div>
          <div
            className="reveal lg:col-span-5"
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
          >
            <h3 className="font-mono text-[11px] font-normal text-mist-brass">
              برای ملک یا پروژه شما
            </h3>
            <p className="mt-3 text-pretty text-sm leading-body text-mist-ivory/60">
              اگر قصد فروش ملکی ممتاز یا معرفی پروژه ویلایی خود را دارید،
              مشخصات آن را بفرستید تا بهترین شیوه ارائه را پیشنهاد دهیم.
            </p>
            <a
              href="#inquire"
              data-track="cta_walkthrough"
              className="mt-6 inline-block rounded-full bg-mist-ivory px-6 py-3 text-[13px] font-medium text-mist-black transition-colors hover:bg-mist-brass-bright"
            >
              درخواست مشاوره فروش ملک
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      <video
        data-autoplay-visible
        src="/proposals_assets/portfolio/hero.mp4"
        poster="/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-mist-black/55" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-mist-black"
      />
      <div aria-hidden="true" className="mist-glow absolute inset-0" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-36 sm:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <p
            className="eyebrow hero-rise"
            style={{ "--rise-delay": "0ms" } as CSSProperties}
          >
            مشاوره تخصصی املاک ممتاز و پروژه‌های خاص
          </p>
          <h1
            className="hero-rise mt-6 text-balance text-hero font-display font-light"
            style={{ "--rise-delay": "90ms" } as CSSProperties}
          >
            هر ملک خاص، شایسته یک{" "}
            <em className="italic text-mist-brass-bright">روایت سینمایی</em>{" "}
            است.
          </h1>
          <p
            className="hero-rise mx-auto mt-7 max-w-2xl text-pretty text-base leading-body text-mist-ivory/75 sm:text-lg"
            style={{ "--rise-delay": "180ms" } as CSSProperties}
          >
            ما در عمارت دیپ‌میست، خرید و فروش املاک لوکس را از آگهی‌های تکراری
            فراتر می‌بریم؛ با تورهای تصویری اختصاصی، پلان سه‌بعدی تعاملی و
            مشاوره دقیق برای مالکین و خریداران سخت‌پسند.
          </p>
          <div
            className="hero-rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ "--rise-delay": "270ms" } as CSSProperties}
          >
            <a
              href="#inquire"
              data-track="cta_hero_primary"
              className="rounded-full bg-mist-ivory px-7 py-3.5 text-sm font-medium text-mist-black transition-colors hover:bg-mist-brass-bright"
            >
              رزرو مشاوره و بازدید
            </a>
            <a
              href="#work"
              data-track="cta_hero_secondary"
              className="rounded-full glass-chip px-7 py-3.5 text-sm font-medium text-mist-ivory/85 transition-colors hover:border-mist-brass/50 hover:text-mist-ivory"
            >
              مشاهده فایل‌های ویژه
            </a>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="hero-rise absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[11px] text-mist-ivory/45"
        style={{ "--rise-delay": "600ms" } as CSSProperties}
      >
        اسکرول کنید
      </p>
    </section>
  );
}

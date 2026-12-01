"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ATICO_LIGHT_FRAMES,
  BY_THE_NUMBERS_STATS,
  FLOOR_PLAN_DEMO,
  FURNISHED_PLAN_FRAMES,
  LIGHT_SIMULATOR,
  LISTING_IN_LANGUAGES,
  RENOVATION_RENDER_FRAMES,
  STICKY_STAGES,
  VIRTUAL_STAGING_FRAMES,
  WOVEN_CHAPTERS,
} from "@/data/siteData";

function toPersianDigits(num: string | number) {
  return String(num).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

function CyclingImageCard({
  frames,
  intervalMs = 2800,
}: {
  frames: readonly { src: string; alt: string }[];
  intervalMs?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % frames.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [frames.length, intervalMs]);

  return (
    <div className="relative h-full w-full">
      {frames.map((frame, idx) => (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          key={frame.src}
          src={frame.src}
          alt={idx === index ? frame.alt : ""}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            idx === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export function AnatomySection() {
  const stickyContainerRef = useRef<HTMLDivElement | null>(null);
  const [stickyStage, setStickyStage] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = stickyContainerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      const idx = Math.min(
        STICKY_STAGES.length - 1,
        Math.floor(progress * STICKY_STAGES.length)
      );
      setStickyStage(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const [statIdx, setStatIdx] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setStatIdx((i) => (i + 1) % BY_THE_NUMBERS_STATS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const [langCode, setLangCode] = useState<string>(LISTING_IN_LANGUAGES[0].code);
  const activeLang =
    LISTING_IN_LANGUAGES.find((l) => l.code === langCode) ??
    LISTING_IN_LANGUAGES[0];

  const [roomId, setRoomId] = useState<string>(FLOOR_PLAN_DEMO.rooms[0].id);
  const activeRoom =
    FLOOR_PLAN_DEMO.rooms.find((r) => r.id === roomId) ??
    FLOOR_PLAN_DEMO.rooms[0];

  const [lightVal, setLightVal] = useState(0);
  const activeLightIdx = Math.min(
    LIGHT_SIMULATOR.length - 1,
    Math.round(lightVal / 100)
  );
  const activeLightLabel = LIGHT_SIMULATOR[activeLightIdx].label;

  return (
    <section id="anatomy" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-6 pt-24 sm:pt-32">
        <div
          className="reveal"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="eyebrow">۰۵ — استاندارد معرفی هر ملک</p>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-balance text-display font-display font-light">
              تجربه‌ای جامع از{" "}
              <em className="italic text-mist-brass-bright">تمام</em> زوایای
              خانه
            </h2>
            <p className="max-w-[40ch] text-sm leading-body text-mist-ivory/60">
              هر فایل در عمارت دیپ‌میست یک پروداکشن کامل است، نه صرفاً چند عکس
              گالری. گوشه‌ای از امکاناتی که در اختیار شماست:
            </p>
          </div>
        </div>
      </div>

      <a
        href="#anatomy-overview"
        className="glass-chip fixed right-6 top-24 z-50 -translate-y-[500%] rounded-full px-5 py-3 font-mono text-[11px] text-mist-ivory transition-transform focus:translate-y-0"
      >
        رد کردن سکانس ویدئویی
      </a>

      <div className="mt-16">
        <div
          ref={stickyContainerRef}
          className="relative"
          style={{ height: "420svh" }}
        >
          <div className="sticky top-0 h-svh">
            <div
              aria-hidden="true"
              className="relative h-full w-full overflow-hidden bg-mist-surface"
            >
              {STICKY_STAGES.map((stage, idx) => (
                <div
                  key={stage.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                    idx === stickyStage ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <video
                    data-autoplay-visible
                    src={stage.video}
                    poster={stage.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={stage.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-mist-black/80 via-mist-black/30 to-transparent" />
              <p className="absolute bottom-6 left-5 z-10 font-mono text-[12px] text-mist-ivory/70 sm:bottom-10 sm:left-8">
                {toPersianDigits(String(stickyStage + 1).padStart(2, "0"))} /{" "}
                {toPersianDigits(String(STICKY_STAGES.length).padStart(2, "0"))}
              </p>

              <div className="absolute inset-x-0 bottom-0 p-6 pl-20 sm:p-10">
                {STICKY_STAGES.map((stage, idx) => {
                  const isActive = idx === stickyStage;
                  return (
                    <div
                      key={stage.id}
                      className={`max-w-xl transition-opacity duration-500 motion-reduce:transition-none ${
                        idx === 0
                          ? isActive
                            ? "opacity-100"
                            : "pointer-events-none opacity-0"
                          : `pointer-events-none absolute inset-x-6 bottom-6 sm:inset-x-10 sm:bottom-10 ${
                              isActive ? "opacity-100" : "opacity-0"
                            }`
                      }`}
                    >
                      <p className="font-mono text-[11px] text-mist-brass">
                        {stage.tag}
                      </p>
                      <h3 className="font-display mt-2 text-2xl font-light sm:text-3xl">
                        {stage.title}
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-[13px] leading-body text-mist-ivory/70 sm:text-sm">
                        {stage.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-20 sm:pb-32">
        <div
          className="reveal"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p
            id="anatomy-overview"
            className="scroll-mt-24 font-mono text-[11px] text-mist-ivory/55"
          >
            تمام امکانات معرفی ملک، در یک نگاه
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-[clamp(20px,2vw,32px)] min-[860px]:grid-cols-3">
          {/* 1. Cinematic film */}
          <div
            className="reveal"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <article className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <video
                  data-autoplay-visible
                  src="/proposals_assets/portfolio/reel/cinematic.mp4"
                  poster="/proposals_assets/listings/promanglais/cinematic/reveal-poster.jpg"
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label="معرفی سینمایی نمای بیرونی"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mist-black/70 to-transparent to-[52%]" />
              </div>
              <div className="px-5 pb-[22px] pt-[18px]">
                <p className="font-mono text-[11px] text-mist-brass">
                  فیلم سینمایی
                </p>
                <h3 className="font-display mt-2 text-[22px] font-light leading-snug">
                  ورودی باشکوه و متحرک
                </h3>
                <p className="mt-2 text-[13px] leading-body text-mist-ivory/60">
                  شروعی سینمایی و درجه‌بندی‌شده؛ اولین حسی که خریدار از ملک
                  دریافت می‌کند.
                </p>
              </div>
            </article>
          </div>

          {/* 2. Interior film */}
          <div
            className="reveal"
            style={{ "--reveal-delay": "90ms" } as CSSProperties}
          >
            <article className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <video
                  data-autoplay-visible
                  src="/proposals_assets/portfolio/reel/interior.mp4"
                  poster="/proposals_assets/listings/pedralbes/cinematic/interior-poster.jpg"
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label="تور فضای داخلی ملک"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mist-black/70 to-transparent to-[52%]" />
              </div>
              <div className="px-5 pb-[22px] pt-[18px]">
                <p className="font-mono text-[11px] text-mist-brass">
                  گام به درون خانه
                </p>
                <h3 className="font-display mt-2 text-[22px] font-light leading-snug">
                  فیلم فضاهای داخلی
                </h3>
                <p className="mt-2 text-[13px] leading-body text-mist-ivory/60">
                  تور تصویری دوم که حس حرکت در پذیرایی، آشپزخانه و اتاق‌ها را
                  منتقل می‌کند.
                </p>
              </div>
            </article>
          </div>

          {/* 3. Light of day */}
          <div
            className="reveal"
            style={{ "--reveal-delay": "180ms" } as CSSProperties}
          >
            <article className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <CyclingImageCard frames={ATICO_LIGHT_FRAMES} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mist-black/70 to-transparent to-[52%]" />
              </div>
              <div className="px-5 pb-[22px] pt-[18px]">
                <p className="font-mono text-[11px] text-mist-brass">
                  نور در طول روز
                </p>
                <h3 className="font-display mt-2 text-[22px] font-light leading-snug">
                  از سپیده‌دم تا شب
                </h3>
                <p className="mt-2 text-[13px] leading-body text-mist-ivory/60">
                  نمایش یک چشم‌انداز واحد در ساعات مختلف؛ نوری که عاشقش
                  می‌شوید.
                </p>
              </div>
            </article>
          </div>

          {/* 4. Renovation render */}
          <div
            className="reveal"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <article className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <CyclingImageCard frames={RENOVATION_RENDER_FRAMES} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mist-black/70 to-transparent to-[52%]" />
              </div>
              <div className="px-5 pb-[22px] pt-[18px]">
                <p className="font-mono text-[11px] text-mist-brass">
                  رندر بازسازی
                </p>
                <h3 className="font-display mt-2 text-[22px] font-light leading-snug">
                  بازطراحی در نور غروب
                </h3>
                <p className="mt-2 text-[13px] leading-body text-mist-ivory/60">
                  طرح‌های واقع‌گرایانه از آینده فضا پس از بازسازی و دیزاین
                  داخلی.
                </p>
              </div>
            </article>
          </div>

          {/* 5. Virtual staging */}
          <div
            className="reveal"
            style={{ "--reveal-delay": "90ms" } as CSSProperties}
          >
            <article className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <CyclingImageCard frames={VIRTUAL_STAGING_FRAMES} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mist-black/70 to-transparent to-[52%]" />
              </div>
              <div className="px-5 pb-[22px] pt-[18px]">
                <p className="font-mono text-[11px] text-mist-brass">
                  چیدمان مجازی
                </p>
                <h3 className="font-display mt-2 text-[22px] font-light leading-snug">
                  از فضای خام تا مبله
                </h3>
                <p className="mt-2 text-[13px] leading-body text-mist-ivory/60">
                  نمایش پتانسیل واحدهای خالی با مبلمان و دکوراسیون هماهنگ با
                  معماری.
                </p>
              </div>
            </article>
          </div>

          {/* 6. Furnished 3D plan */}
          <div
            className="reveal"
            style={{ "--reveal-delay": "180ms" } as CSSProperties}
          >
            <article className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <CyclingImageCard frames={FURNISHED_PLAN_FRAMES} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mist-black/70 to-transparent to-[52%]" />
              </div>
              <div className="px-5 pb-[22px] pt-[18px]">
                <p className="font-mono text-[11px] text-mist-brass">
                  پلان سه‌بعدی مبله
                </p>
                <h3 className="font-display mt-2 text-[22px] font-light leading-snug">
                  چیدمان فضا در یک نگاه
                </h3>
                <p className="mt-2 text-[13px] leading-body text-mist-ivory/60">
                  نقشه سه‌بعدی از نمای بالا با تفکیک دقیق فضاها و نورپردازی
                  طبیعی.
                </p>
              </div>
            </article>
          </div>

          {/* 7. By the numbers */}
          <div
            className="reveal"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <article className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <video
                  data-autoplay-visible
                  src="/proposals_assets/listings/premia/key-facts/walkthrough.mp4"
                  poster="/proposals_assets/listings/premia/key-facts/walkthrough-poster.jpg"
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label="نمایش مشخصات کلیدی روی تصویر واقعی اتاق"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-[18px] right-5 z-10 flex flex-col gap-1">
                  <div
                    key={BY_THE_NUMBERS_STATS[statIdx].n}
                    className="transition-all duration-500 translate-y-0 opacity-100"
                  >
                    <span className="font-display block text-[42px] font-light leading-[0.95] text-mist-brass-bright [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]">
                      {BY_THE_NUMBERS_STATS[statIdx].n}
                    </span>
                    <span className="font-mono mt-1 block text-[11px] text-mist-ivory">
                      {BY_THE_NUMBERS_STATS[statIdx].u}
                    </span>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mist-black/70 to-transparent to-[52%]" />
              </div>
              <div className="px-5 pb-[22px] pt-[18px]">
                <p className="font-mono text-[11px] text-mist-brass">
                  اعداد و مشخصات
                </p>
                <h3 className="font-display mt-2 text-[22px] font-light leading-snug">
                  روایت آمار روی تصویر
                </h3>
                <p className="mt-2 text-[13px] leading-body text-mist-ivory/60">
                  نمایش متراژ، قیمت و تعداد اتاق‌ها هم‌زمان با ویدئوی واقعی
                  فضا.
                </p>
              </div>
            </article>
          </div>

          {/* 8. The neighbourhood */}
          <div
            className="reveal"
            style={{ "--reveal-delay": "90ms" } as CSSProperties}
          >
            <article className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <video
                  data-autoplay-visible
                  src="/proposals_assets/portfolio/reel/neighbourhood.mp4"
                  poster="/proposals_assets/listings/debeus/neighborhood/intro-poster.jpg"
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label="قدم‌زدن در محله و دسترسی‌های پیرامون"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mist-black/70 to-transparent to-[52%]" />
              </div>
              <div className="px-5 pb-[22px] pt-[18px]">
                <p className="font-mono text-[11px] text-mist-brass">
                  بافت و دسترسی محله
                </p>
                <h3 className="font-display mt-2 text-[22px] font-light leading-snug">
                  پیاده‌روی در اطراف ملک
                </h3>
                <p className="mt-2 text-[13px] leading-body text-mist-ivory/60">
                  آشنایی با کوچه، مراکز خرید، بوستان‌ها و مسیرهای دسترسی پیرامون.
                </p>
              </div>
            </article>
          </div>

          {/* 9. Local-first / In their language */}
          <div
            className="reveal"
            style={{ "--reveal-delay": "180ms" } as CSSProperties}
          >
            <article className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-6 px-5">
                  <p className="font-display max-w-[18ch] text-center text-[clamp(20px,1.8vw,25px)] font-light italic leading-[1.3] text-mist-brass-bright">
                    {activeLang.title}
                  </p>
                  <div
                    className="flex flex-wrap justify-center gap-1.5"
                    role="group"
                    aria-label="نمایش عنوان ملک به زبان‌های دیگر"
                  >
                    {LISTING_IN_LANGUAGES.map((lang) => {
                      const isActive = lang.code === activeLang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          aria-pressed={isActive}
                          aria-label={
                            lang.code === "+" ? "سایر زبان‌ها" : undefined
                          }
                          onClick={() => setLangCode(lang.code)}
                          className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                            isActive
                              ? "border-mist-brass/70 text-mist-brass-bright"
                              : "border-mist-ivory/15 text-mist-ivory/55 hover:border-mist-ivory/40 hover:text-mist-ivory"
                          }`}
                        >
                          {lang.code}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-mist-black/70 to-transparent to-[52%]" />
              </div>
              <div className="px-5 pb-[22px] pt-[18px]">
                <p className="font-mono text-[11px] text-mist-brass">
                  چندزبانه
                </p>
                <h3 className="font-display mt-2 text-[22px] font-light leading-snug">
                  به زبان خریدار بین‌المللی
                </h3>
                <p className="mt-2 text-[13px] leading-body text-mist-ivory/60">
                  تغییر آنی زبان برای سرمایه‌گذاران و ایرانیان مقیم خارج.
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* Live Floor Plan */}
        <div
          className="reveal mt-20"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-mono text-[11px] text-mist-ivory/55">
              امتحان کنید — پلان زنده و تعاملی
            </p>
            <p className="max-w-[44ch] text-sm leading-body text-mist-ivory/60">
              روی هر بخش از نقشه کلیک کنید تا تصویر واقعی همان اتاق با چیدمان
              کامل نمایش داده شود.
            </p>
          </div>
        </div>

        <div
          className="reveal-media mt-6"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <div className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
            <div className="flex flex-col md:flex-row">
              <div className="relative md:w-[46%] md:flex-none">
                <div className="relative bg-[#f4efe6] p-4 sm:p-6">
                  <div dir="ltr" className="relative aspect-[1386/1135]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={FLOOR_PLAN_DEMO.plan}
                      alt={FLOOR_PLAN_DEMO.planAlt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                    {FLOOR_PLAN_DEMO.rooms.map((room) => {
                      const isActive = room.id === activeRoom.id;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setRoomId(room.id)}
                          style={{ left: `${room.x}%`, top: `${room.y}%` }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors lg:px-3 lg:text-[11px] ${
                            isActive
                              ? "border-mist-brass bg-mist-black text-mist-brass-bright"
                              : "border-mist-black/25 bg-mist-ivory/85 text-mist-black hover:border-mist-black/60"
                          }`}
                        >
                          <span className="lg:hidden">{room.short}</span>
                          <span className="hidden lg:inline">{room.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="relative min-h-[320px] flex-1 md:min-h-0">
                {FLOOR_PLAN_DEMO.rooms.map((room) => {
                  const isActive = room.id === activeRoom.id;
                  return (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      key={room.id}
                      src={room.photo}
                      alt={isActive ? room.alt : ""}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  );
                })}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-mist-black/70 to-transparent" />
                <p className="absolute bottom-4 right-5 font-mono text-[11px] text-mist-ivory/90">
                  {activeRoom.label} — نمای چیدمان‌شده
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Light Simulator */}
        <div
          className="reveal mt-20"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-mono text-[11px] text-mist-ivory/55">
              شبیه‌ساز نور — ساعت به ساعت
            </p>
            <p className="max-w-[44ch] text-sm leading-body text-mist-ivory/60">
              اسلایدر را بکشید و نور طبیعی خانه را از طلوع آفتاب تا شب، از
              همین زاویه و با عکاسی واقعی ببینید.
            </p>
          </div>
        </div>

        <div
          className="reveal-media mt-6"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <div className="overflow-hidden rounded-[2px] border hairline bg-mist-surface">
            <div className="relative aspect-[4/3] sm:aspect-[21/10]">
              {LIGHT_SIMULATOR.map((frame, idx) => {
                const dist = Math.abs(lightVal - idx * 100);
                const opacity = Math.max(0, Math.min(1, 1 - dist / 100));
                return (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    key={frame.id}
                    src={frame.src}
                    alt={idx === activeLightIdx ? frame.alt : ""}
                    loading="lazy"
                    decoding="async"
                    style={{ opacity }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                );
              })}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-mist-black/75 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:p-6">
                <input
                  type="range"
                  min={0}
                  max={300}
                  value={lightVal}
                  onChange={(e) => setLightVal(Number(e.target.value))}
                  aria-label="ساعت روز"
                  aria-valuetext={activeLightLabel}
                  className="w-full accent-mist-brass sm:max-w-md"
                />
                <div className="flex max-w-md justify-between">
                  {LIGHT_SIMULATOR.map((frame, idx) => {
                    const isActive = idx === activeLightIdx;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => setLightVal(idx * 100)}
                        className={`font-mono text-[11px] transition-colors ${
                          isActive
                            ? "text-mist-brass-bright"
                            : "text-mist-ivory/55 hover:text-mist-ivory"
                        }`}
                      >
                        {frame.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Woven through every chapter */}
        <div
          className="reveal mt-20"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="font-mono text-[11px] text-mist-ivory/55">
            امکاناتی که در تمام مراحل همراه شماست
          </p>
        </div>

        <div className="mt-6 grid gap-x-10 gap-y-10 border-t hairline pt-10 sm:grid-cols-2">
          {WOVEN_CHAPTERS.map((item, idx) => (
            <div
              key={item.title}
              className="reveal"
              style={
                {
                  "--reveal-delay": `${(idx % 2) * 100}ms`,
                } as CSSProperties
              }
            >
              <h3 className="text-base font-medium">{item.title}</h3>
              <p className="mt-2.5 text-pretty text-sm leading-body text-mist-ivory/60">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

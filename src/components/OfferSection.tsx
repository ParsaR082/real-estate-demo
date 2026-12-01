import type { CSSProperties } from "react";
import { DELIVERABLES, METRICS, OFFERS } from "@/data/siteData";

export function OfferSection() {
  return (
    <section
      id="offer"
      className="scroll-mt-24 border-y hairline bg-mist-deep"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <div
          className="reveal max-w-2xl"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="eyebrow">۰۷ — خدمات تخصصی ما</p>
          <h2 className="mt-5 text-balance text-display font-display font-light">
            یک استاندارد واحد،{" "}
            <em className="italic text-mist-brass-bright">سه</em> مسیر همکاری.
          </h2>
          <p className="mt-5 text-pretty leading-body text-mist-ivory/65">
            چه به دنبال خرید یک واحد خاص باشید، چه قصد فروش انحصاری ملک
            ارزشمندتان را داشته باشید و چه سازنده یک پروژه لوکس باشید؛ تیم
            دیپ‌میست کنار شماست.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OFFERS.map((offer, idx) => (
            <div
              key={offer.num}
              className="reveal rounded-[2px] border hairline bg-mist-surface p-8 sm:p-10"
              style={{ "--reveal-delay": `${idx * 120}ms` } as CSSProperties}
            >
              <p className="font-mono text-[11px] text-mist-brass">
                {offer.num}
              </p>
              <h3 className="mt-4 text-xl font-medium tracking-[-0.01em]">
                {offer.title}
              </h3>
              <p className="mt-3 text-pretty text-sm leading-body text-mist-ivory/65">
                {offer.body}
              </p>
            </div>
          ))}
        </div>

        <div
          className="reveal mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t hairline pt-12 sm:grid-cols-4"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          {METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-display text-[46px] font-light leading-[0.9] text-mist-brass-bright">
                {metric.value}
              </p>
              <p className="mt-3 font-mono text-[11px] text-mist-ivory/60">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <div
          className="reveal mt-20"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="font-mono text-[11px] text-mist-ivory/55">
            آنچه در هر پرونده ملکی ارائه می‌شود
          </p>
        </div>

        <div className="mt-6 grid gap-x-10 gap-y-10 border-t hairline pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {DELIVERABLES.map((item, idx) => (
            <div
              key={item.title}
              className="reveal"
              style={
                { "--reveal-delay": `${(idx % 3) * 90}ms` } as CSSProperties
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

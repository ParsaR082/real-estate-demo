import type { CSSProperties } from "react";
import { FAQS } from "@/data/siteData";

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div
            className="reveal lg:col-span-4"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <p className="eyebrow">۰۹ — پرسش‌های متداول</p>
            <h2 className="mt-5 text-balance text-display font-display font-light">
              سوالاتی که{" "}
              <em className="italic text-mist-brass-bright">پیش از شروع</em>{" "}
              می‌پرسند.
            </h2>
          </div>

          <div className="lg:col-span-8">
            {FAQS.map((item, idx) => (
              <div
                key={item.q}
                className="reveal"
                style={{ "--reveal-delay": `${idx * 60}ms` } as CSSProperties}
              >
                <details className="faq group border-b hairline">
                  <summary className="-mx-3 flex cursor-pointer list-none items-center justify-between gap-6 rounded-[2px] px-3 py-6 text-right text-base font-medium transition-colors hover:bg-mist-hover active:bg-mist-pressed sm:text-lg">
                    {item.q}
                  </summary>
                  <p className="max-w-2xl pb-7 text-pretty text-sm leading-body text-mist-ivory/65 sm:text-base">
                    {item.a}
                  </p>
                </details>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

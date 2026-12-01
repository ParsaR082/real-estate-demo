import type { CSSProperties } from "react";
import { PROCESS_STEPS } from "@/data/siteData";

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <div
          className="reveal max-w-2xl"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="eyebrow">۰۸ — فرآیند همکاری</p>
          <h2 className="mt-5 text-balance text-display font-display font-light">
            از نخستین تماس تا قرارداد{" "}
            <em className="italic text-mist-brass-bright">مطمئن</em>، در چهار
            گام.
          </h2>
        </div>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {PROCESS_STEPS.map((item, idx) => (
            <li
              key={item.step}
              className="reveal"
              style={{ "--reveal-delay": `${idx * 100}ms` } as CSSProperties}
            >
              <div className="border-t border-mist-brass/40 pt-6">
                <p className="font-mono text-[11px] text-mist-brass">
                  {item.step}
                </p>
                <h3 className="mt-3 text-lg font-medium tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-pretty text-sm leading-body text-mist-ivory/60">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div
          className="reveal mt-14 max-w-3xl"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
        >
          <p className="text-pretty text-sm leading-body text-mist-ivory/55">
            شفافیت کامل در تمام مراحل، بدون اتلاف وقت با بازدیدهای غیرضروری و با
            پشتیبانی حقوقی تا آخرین امضا.
          </p>
        </div>
      </div>
    </section>
  );
}

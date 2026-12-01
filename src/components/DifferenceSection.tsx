import type { CSSProperties } from "react";

const USUAL_LISTING = [
  "یکی از هزاران آگهی مشابه در پلتفرم‌های عمومی",
  "عکس‌های پراکنده و جدول‌های خشک مشخصات",
  "تبلیغات رقبا و ده‌ها فایل دیگر در یک کلیک فاصله",
  "خریدار در کمتر از سی ثانیه از آن عبور می‌کند",
];

const DEEPMIST_SITE = [
  "هر ملک خاص با یک صفحه اختصاصی و هویت مستقل",
  "تور تصویری گام‌به‌گام که خریدار را وارد فضای واقعی خانه می‌کند",
  "نمایش انحصاری زیر نظر تیم مشاوره شما — بدون حواس‌پرتی و رقیب",
  "خریدار دقیقه‌ها با ملک درگیر می‌شود و مالک ارزش واقعی دارایی‌اش را می‌بیند",
];

export function DifferenceSection() {
  return (
    <section id="difference" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <div
          className="reveal max-w-2xl"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="eyebrow">۰۶ — تفاوت رویکرد ما</p>
          <h2 className="mt-5 text-balance text-display font-display font-light">
            یک آگهی معمولی ملک را توضیح می‌دهد؛ یک پرزنتیشن اختصاصی آن را{" "}
            <em className="italic text-mist-brass-bright">می‌فروشد</em>.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div
            className="reveal rounded-[2px] border hairline p-8 sm:p-10"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <p className="font-mono text-[11px] text-mist-ivory/55">
              فروش به روش سنتی
            </p>
            <ul className="mt-6 space-y-4">
              {USUAL_LISTING.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-pretty text-sm leading-body text-mist-ivory/55"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-mist-ivory/30"
                  >
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="reveal rounded-[2px] border border-mist-brass/25 bg-mist-surface p-8 sm:p-10"
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
          >
            <p className="font-mono text-[11px] text-mist-brass">
              روش عمارت دیپ‌میست
            </p>
            <ul className="mt-6 space-y-4">
              {DEEPMIST_SITE.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-pretty text-sm leading-body text-mist-ivory/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-mist-brass"
                  >
                    ◆
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="reveal mt-12 max-w-3xl"
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          <p className="text-pretty leading-body text-mist-ivory/65">
            در معاملات املاک ممتاز، کیفیت ارائه مستقیماً بر سرعت فروش و
            قدرت چانه‌زنی اثر می‌گذارد. وقتی خریدار پیش از بازدید، خانه را با
            چنین کیفیتی لمس می‌کند، فرآیند تصمیم‌گیری کوتاه‌تر و شفاف‌تر می‌شود.
          </p>
        </div>
      </div>
    </section>
  );
}

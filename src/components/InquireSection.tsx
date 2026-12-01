"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/data/siteData";

export function InquireSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="inquire"
      className="relative scroll-mt-24 overflow-hidden border-t hairline"
    >
      <div aria-hidden="true" className="mist-glow absolute inset-0" />
      <div className="relative mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            className="reveal lg:col-span-5"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            <p className="eyebrow">۱۰ — شروع گفتگو</p>
            <h2 className="mt-5 text-balance text-display font-display font-light">
              ملکی ارزشمندتر از یک{" "}
              <em className="italic text-mist-brass-bright">آگهی معمولی</em>{" "}
              دارید؟
            </h2>
            <p className="mt-5 text-pretty leading-body text-mist-ivory/65">
              درباره ملکی که قصد خرید یا فروش آن را دارید برای ما بنویسید.
              مشاوران تخصصی ما با بررسی دقیق منطقه و شرایط بازار با شما تماس
              می‌گیرند.
            </p>
            <p className="mt-8 border-r-2 border-mist-brass/40 pr-4 text-pretty text-sm leading-body text-mist-ivory/50">
              بهترین نقطه شروع: مشخصات ملک یا محدوده مورد نظرتان را ثبت کنید
              تا در کمتر از ۲۴ ساعت پیشنهادهای متناسب و کارشناسی‌شده را دریافت
              کنید.
            </p>
          </div>

          <div
            className="reveal lg:col-span-7"
            style={{ "--reveal-delay": "140ms" } as CSSProperties}
          >
            <div className="glass rounded-2xl p-7 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden"
                >
                  <label htmlFor="inquiry-company">شرکت</label>
                  <input
                    id="inquiry-company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    name="company"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-2 block text-xs font-medium text-mist-ivory/70"
                    >
                      نام و نام خانوادگی
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="سهراب سپهری"
                      name="name"
                      className="w-full rounded-lg border hairline bg-mist-black/60 px-4 py-3 text-sm text-mist-ivory placeholder:text-mist-ivory/30 focus:border-mist-brass/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-agency"
                      className="mb-2 block text-xs font-medium text-mist-ivory/70"
                    >
                      نوع درخواست
                    </label>
                    <input
                      id="inquiry-agency"
                      type="text"
                      placeholder="خرید، فروش یا سرمایه‌گذاری"
                      name="agency"
                      className="w-full rounded-lg border hairline bg-mist-black/60 px-4 py-3 text-sm text-mist-ivory placeholder:text-mist-ivory/30 focus:border-mist-brass/60"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="mb-2 block text-xs font-medium text-mist-ivory/70"
                    >
                      شماره تماس یا ایمیل
                    </label>
                    <input
                      id="inquiry-email"
                      type="text"
                      required
                      placeholder="۰۹۱۲۰۰۰۰۰۰۰ یا ایمیل"
                      name="email"
                      className="w-full rounded-lg border hairline bg-mist-black/60 px-4 py-3 text-sm text-mist-ivory placeholder:text-mist-ivory/30 focus:border-mist-brass/60"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inquiry-listing"
                      className="mb-2 block text-xs font-medium text-mist-ivory/70"
                    >
                      منطقه یا نام فایل{" "}
                      <span className="text-mist-ivory/55">(اختیاری)</span>
                    </label>
                    <input
                      id="inquiry-listing"
                      type="text"
                      placeholder="مثلاً فرشته، زعفرانیه، نیاوران..."
                      name="listing"
                      className="w-full rounded-lg border hairline bg-mist-black/60 px-4 py-3 text-sm text-mist-ivory placeholder:text-mist-ivory/30 focus:border-mist-brass/60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="mb-2 block text-xs font-medium text-mist-ivory/70"
                  >
                    توضیحات شما
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    placeholder="متراژ، بودجه، ویژگی‌های مد نظر یا جزئیات ملکی که قصد فروش آن را دارید بنویسید."
                    className="w-full rounded-lg border hairline bg-mist-black/60 px-4 py-3 text-sm text-mist-ivory placeholder:text-mist-ivory/30 focus:border-mist-brass/60"
                  />
                </div>

                {submitted && (
                  <p className="rounded-lg border border-mist-brass/40 bg-mist-surface px-4 py-3 text-sm text-mist-brass-bright">
                    سپاسگزاریم — درخواست شما با موفقیت ثبت شد. مشاوران ما به‌زودی با شما تماس می‌گیرند.
                  </p>
                )}

                <div className="flex flex-col items-start gap-4 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    data-track="cta_inquire_click"
                    className="whitespace-nowrap rounded-full bg-mist-ivory px-7 py-3.5 text-sm font-medium text-mist-black transition-colors hover:bg-mist-brass-bright disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    ارسال درخواست مشاوره
                  </button>
                  <a
                    href={WHATSAPP_URL}
                    data-track="cta_whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="گفتگو در واتس‌اپ"
                    className="whitespace-nowrap rounded-full glass-chip px-7 py-3.5 text-sm font-medium text-mist-ivory/85 transition-colors hover:border-mist-brass/50 hover:text-mist-ivory"
                  >
                    گفتگوی مستقیم در واتس‌اپ ←
                  </a>
                </div>

                <p className="text-xs leading-body text-mist-ivory/55">
                  پاسخ‌گویی در کمتر از یک روز کاری — یا مستقیماً به نشانی{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="link-wipe font-medium text-mist-brass hover:text-mist-brass-bright"
                  >
                    {CONTACT_EMAIL}
                  </a>{" "}
                  ایمیل بزنید.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  WORK_ITEMS,
} from "@/data/siteData";

export function Footer({ isSubpage = false }: { isSubpage?: boolean }) {
  const inquireHref = isSubpage ? "/#inquire" : "#inquire";

  return (
    <footer className="border-t hairline">
      <div className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="flex items-baseline gap-2 text-sm font-medium tracking-tight">
              <span aria-hidden="true" className="font-mono text-mist-brass">
                ◆
              </span>
              عمارت دیپ‌میست
            </p>
            <p className="mt-3 text-pretty text-sm leading-body text-mist-ivory/50">
              مشاوره تخصصی، خرید و فروش املاک لوکس و پروژه‌های خاص — با تورهای
              سینمایی، پلان سه‌بعدی و شفافیت کامل.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-10">
            <div>
              <p className="font-mono text-[11px] text-mist-ivory/55">
                فایل‌های فعال
              </p>
              <ul className="mt-4 space-y-2.5">
                {WORK_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-wipe text-sm text-mist-ivory/70 transition-colors hover:text-mist-ivory"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] text-mist-ivory/55">
                ارتباط با ما
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sm text-mist-ivory/70 transition-colors hover:text-mist-ivory"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    data-track="cta_whatsapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`تماس و واتس‌اپ ${WHATSAPP_DISPLAY}`}
                    className="text-sm text-mist-ivory/70 transition-colors hover:text-mist-ivory"
                  >
                    واتس‌اپ و تماس:{" "}
                    <span dir="ltr" className="inline-block">
                      {WHATSAPP_DISPLAY}
                    </span>
                  </a>
                </li>
                <li>
                  <Link
                    href={inquireHref}
                    data-track="cta_footer_inquire"
                    className="text-sm text-mist-ivory/70 transition-colors hover:text-mist-ivory"
                  >
                    رزرو مشاوره و بازدید
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-mist-ivory/55">
            © ۱۴۰۵ عمارت دیپ‌میست — تمامی حقوق محفوظ است
          </p>
          <Link
            href="/privacy"
            className="link-wipe font-mono text-[11px] text-mist-ivory/55 transition-colors hover:text-mist-ivory"
          >
            حریم خصوصی
          </Link>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="select-none whitespace-nowrap px-6 pb-4 text-center font-display font-light leading-none text-[min(12.5vw,10.5rem)] text-mist-ivory"
      >
        دیپ‌میست
      </p>
    </footer>
  );
}

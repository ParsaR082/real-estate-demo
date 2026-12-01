import type { CSSProperties } from "react";
import { WORK_ITEMS, type WorkItem } from "@/data/siteData";

function WorkCard({
  item,
  aspectClass,
  delayMs,
  wrapperClass,
}: {
  item: WorkItem;
  aspectClass: string;
  delayMs: number;
  wrapperClass: string;
}) {
  return (
    <div
      className={wrapperClass}
      style={{ "--reveal-delay": `${delayMs}ms` } as CSSProperties}
    >
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`مشاهده پرونده ملک: ${item.title}`}
        className="group block"
      >
        <div
          className={`relative ${aspectClass} overflow-hidden rounded-[2px] border hairline bg-mist-surface`}
        >
          <video
            data-autoplay-visible
            src={item.video}
            poster={item.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-label={item.videoAria}
            className="h-full w-full object-cover transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-mist-black/0 transition-colors duration-[450ms] group-hover:bg-mist-black/25"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[18px] left-5 z-10 font-mono text-[10px] text-mist-ivory opacity-0 translate-y-2 transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-90 group-hover:translate-y-0"
          >
            مشاهده ملک <b className="font-normal text-mist-brass-bright">←</b>
          </span>
        </div>
        <div className="mt-4">
          <p className="font-mono text-[11px] text-mist-ivory/55">
            {item.city} · {item.price}
          </p>
          <h3 className="relative mt-2 inline-block font-display text-2xl font-light after:absolute after:right-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-mist-brass after:transition-[width] after:duration-[550ms] group-hover:after:w-full">
            {item.title}
          </h3>
          <p className="mt-1 font-mono text-[11px] text-mist-brass">
            {item.agency}
          </p>
        </div>
      </a>
    </div>
  );
}

export function WorkSection() {
  const [featured, ...rest] = WORK_ITEMS;

  return (
    <section id="work" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <div
          className="reveal max-w-2xl"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <p className="eyebrow">۰۱ — فایل‌های برگزیده</p>
          <h2 className="mt-5 text-balance text-display font-display font-light">
            املاکی برای{" "}
            <em className="italic text-mist-brass-bright">زندگی و کشف</em>، نه
            فقط عبور.
          </h2>
          <p className="mt-5 text-pretty leading-body text-mist-ivory/65">
            پنج فایل منتخب از برترین املاک مسکونی شمال تهران؛ هر فایل با ویدئوی
            معرفی اختصاصی، پلان سه‌بعدی و اطلاعات شفاف برای بررسی دقیق پیش از
            بازدید حضوری.
          </p>
        </div>

        <WorkCard
          item={featured}
          aspectClass="aspect-[21/9]"
          delayMs={0}
          wrapperClass="reveal-media mt-16"
        />

        <div className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 max-sm:-mx-6 max-sm:px-6 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4 lg:gap-6">
          {rest.map((item, idx) => (
            <WorkCard
              key={item.id}
              item={item}
              aspectClass="aspect-[4/5]"
              delayMs={idx * 90}
              wrapperClass="reveal-media w-[72vw] flex-none snap-center sm:w-auto"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

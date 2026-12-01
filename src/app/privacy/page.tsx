import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CONTACT_EMAIL } from "@/data/siteData";

export default function PrivacyPage() {
  return (
    <>
      <Header isSubpage />
      <main>
        <section className="mx-auto w-full max-w-2xl px-6 pb-24 pt-32 sm:pt-40">
          <p className="eyebrow">حریم خصوصی</p>
          <h1 className="mt-5 text-balance text-4xl font-display font-light sm:text-5xl">
            سیاست حفظ حریم خصوصی
          </h1>
          <p className="mt-5 text-pretty leading-body text-mist-ivory/65">
            در عمارت دیپ‌میست، شفافیت و احترام به اطلاعات شما اصل اول ماست. در
            این صفحه دقیقاً توضیح داده‌ایم که چه اطلاعاتی ثبت می‌شود و چگونه از
            آن محافظت می‌کنیم.
          </p>

          <div className="mt-12 space-y-10">
            <div>
              <h2 className="text-xl font-display font-light text-mist-ivory">
                فرم درخواست مشاوره و بازدید
              </h2>
              <p className="mt-3 text-pretty leading-body text-mist-ivory/65">
                هنگام ارسال فرم، تنها اطلاعاتی که خودتان وارد می‌کنید (نام،
                شماره تماس یا ایمیل، محدوده و توضیحات ملک) برای پاسخ‌گویی به
                درخواست شما و هماهنگی بازدید استفاده می‌شود و هرگز در اختیار
                اشخاص ثالث قرار نمی‌گیرد.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-light text-mist-ivory">
                بدون ردیاب‌های تبلیغاتی
              </h2>
              <p className="mt-3 text-pretty leading-body text-mist-ivory/65">
                این وب‌سایت از هیچ کوکی تبلیغاتی یا ابزار ردیابی مزاحم استفاده
                نمی‌کند و اطلاعات تماس شما به هیچ فهرست تبلیغاتی اضافه نخواهد
                شد.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-light text-mist-ivory">
                درخواست‌های شما
              </h2>
              <p className="mt-3 text-pretty leading-body text-mist-ivory/65">
                برای ویرایش یا حذف اطلاعات ثبت‌شده خود، کافی است به نشانی{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-mist-brass hover:text-mist-brass-bright"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                ایمیل ارسال کنید.
              </p>
            </div>
          </div>

          <p className="mt-14 border-t hairline pt-6 font-mono text-[11px] text-mist-ivory/55">
            آخرین به‌روزرسانی: آذر ۱۴۰۵
          </p>
        </section>
      </main>
      <Footer isSubpage />
    </>
  );
}

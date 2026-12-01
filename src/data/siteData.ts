export const CONTACT_EMAIL = "info@deepmist-estates.ir";
export const WHATSAPP_URL = "https://wa.me/13028300050";
export const WHATSAPP_DISPLAY = "۰۲۱-۸۸۰۰-۴۵۰۰";

export const NAV_LINKS = [
  { href: "#work", label: "فایل‌های ویژه", hideLg: false },
  { href: "#developments", label: "پروژه‌های نوساز", hideLg: false },
  { href: "#walkthrough", label: "تور سه‌بعدی", hideLg: false },
  { href: "#anatomy", label: "تجربه بازدید", hideLg: false },
  { href: "#offer", label: "خدمات ما", hideLg: false },
  { href: "#process", label: "فرآیند خرید", hideLg: true },
  { href: "#faq", label: "سوالات متداول", hideLg: true },
] as const;

export interface WorkItem {
  id: string;
  title: string;
  city: string;
  price: string;
  agency: string;
  href: string;
  video: string;
  poster: string;
  videoAria: string;
  featured?: boolean;
}

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "promanglais",
    title: "پنت‌هاوس رو به ساحل و افق دریا",
    city: "فرشته · تهران",
    price: "۸۵ میلیارد تومان",
    agency: "دپارتمان املاک لوکس",
    href: "https://proposals.deepmist.ai/promanglais",
    video: "/proposals_assets/portfolio/promanglais/preview.mp4",
    poster: "/work/promanglais-poster.jpg",
    videoAria: "پیش‌نمایش سینمایی پنت‌هاوس رو به ساحل",
    featured: true,
  },
  {
    id: "debeus",
    title: "آپارتمان مدرن دو قدمی ساحل",
    city: "زعفرانیه · تهران",
    price: "۳۴ میلیارد تومان",
    agency: "مجموعه مسکونی آوا",
    href: "https://proposals.deepmist.ai/debeus",
    video: "/proposals_assets/portfolio/debeus/preview.mp4",
    poster: "/work/debeus-poster.jpg",
    videoAria: "پیش‌نمایش سینمایی آپارتمان مدرن دو قدمی ساحل",
  },
  {
    id: "pedralbes",
    title: "بازسازی ۲۰۵ متری با طراحی نئوکلاسیک",
    city: "الهیه · تهران",
    price: "توافقی",
    agency: "معماری و املاک دیپ‌میست",
    href: "https://proposals.deepmist.ai/pedralbes",
    video: "/proposals_assets/portfolio/pedralbes/preview.mp4",
    poster: "/work/pedralbes-poster.jpg",
    videoAria: "پیش‌نمایش سینمایی واحد بازسازی‌شده ۲۰۵ متری",
  },
  {
    id: "premia",
    title: "واحد خانوادگی دلباز با نورگیر جنوبی",
    city: "نیاوران · تهران",
    price: "۴۲ میلیارد تومان",
    agency: "گروه مشاوران دیپ‌میست",
    href: "https://proposals.deepmist.ai/premia",
    video: "/proposals_assets/portfolio/premia/preview.mp4",
    poster: "/work/premia-poster.jpg",
    videoAria: "پیش‌نمایش سینمایی واحد خانوادگی دلباز",
  },
  {
    id: "atico",
    title: "آپارتمان نقلی با تراس اختصاصی",
    city: "قیطریه · تهران",
    price: "۲۶ میلیارد تومان",
    agency: "فایل اختصاصی وی‌آی‌پی",
    href: "https://proposals.deepmist.ai/atico",
    video: "/proposals_assets/portfolio/atico/preview.mp4",
    poster: "/work/atico-poster.jpg",
    videoAria: "پیش‌نمایش سینمایی آپارتمان با تراس اختصاصی",
  },
];

export const CONSTRUCTION_SEQUENCE = {
  frameCount: 120,
  src: (index: number, size: "sm" | "lg") =>
    `/media/craenhof/frames/${size}/frame_${String(index + 1).padStart(4, "0")}.webp`,
  alt: "روند ساخت پروژه مسکونی کرائن‌هوف از زمین خام تا ساختمان تکمیل‌شده",
  phases: [
    { label: "زمین پروژه", from: 0 },
    { label: "پی‌ریزی و فونداسیون", from: 24 },
    { label: "اسکلت و سازه", from: 48 },
    { label: "نما و هویت", from: 72 },
    { label: "تحویل نهایی", from: 96 },
  ],
};

export const DEVELOPMENT_PILLARS = [
  {
    eyebrow: "۲۲ واحد مسکونی",
    title: "یک مجموعه، یک روایت واحد",
    body: "هشت آپارتمان و چهارده خانه ویلایی پیرامون یک باغ مرکزی مشترک؛ با معرفی یکپارچه و شفاف تمام جزئیات پروژه.",
  },
  {
    eyebrow: "انتخاب هوشمند واحد",
    title: "جستجو، مقایسه و رزرو بازدید",
    body: "فیلتر بر اساس متراژ، طبقه و قیمت، مقایسه هم‌زمان سه واحد منتخب و ثبت درخواست بازدید دقیقاً برای همان واحد.",
  },
  {
    eyebrow: "دسترسی‌های محلی",
    title: "سنجش دقیق موقعیت و زمان",
    body: "فاصله واقعی تا مراکز خرید، بوستان، ایستگاه حمل‌ونقل و مسیرهای اصلی به‌صورت پیاده یا سواره روی نقشه زنده.",
  },
] as const;

export const WALKTHROUGH_DEMO = {
  title: "ویلا آناهید",
  city: "لواسان",
  durationSeconds: 51,
  videoHd: "/media/villa-anahid/tour-1080p60.mp4",
  videoSd: "/media/villa-anahid/tour-720p60.mp4",
  poster: "/media/villa-anahid/poster-1920.webp",
  posterSmall: "/media/villa-anahid/poster-960.webp",
  posterAlt: "نمای هوایی غروب از ویلا آناهید با استخر و تراس نورپردازی‌شده",
};

export const RENOVATION_PAIRS = [
  {
    id: "living",
    room: "سالن پذیرایی",
    before: "/proposals_assets/listings/pedralbes/listing/05.jpg",
    after: "/proposals_assets/listings/pedralbes/renovated/living.jpg",
  },
  {
    id: "terrace",
    room: "تراس و فضای باز",
    before: "/proposals_assets/listings/pedralbes/listing/03.jpg",
    after: "/proposals_assets/listings/pedralbes/renovated/terrace.jpg",
  },
  {
    id: "kitchen",
    room: "آشپزخانه",
    before: "/proposals_assets/listings/debeus/listing/07.jpg",
    after: "/proposals_assets/listings/debeus/renovated/kitchen.jpg",
  },
  {
    id: "bathroom",
    room: "سرویس و حمام",
    before: "/proposals_assets/listings/debeus/listing/08.jpg",
    after: "/proposals_assets/listings/debeus/renovated/bathroom.jpg",
  },
] as const;

export const STICKY_STAGES = [
  {
    id: "cinematic",
    tag: "معرفی سینمایی",
    title: "ورودی باشکوه و ماندگار",
    body: "نمایش سینمایی و درجه‌بندی‌شده از نمای بیرونی و فضای پیرامون — نخستین تصویری که خریدار می‌بیند.",
    video: "/proposals_assets/portfolio/promanglais/preview.mp4",
    poster: "/work/promanglais-poster.jpg",
  },
  {
    id: "interior",
    tag: "قدم به درون خانه",
    title: "تور فضاهای داخلی",
    body: "حرکت روان دوربین در سالن، نشیمن و جزئیات معماری داخلی ملک.",
    video: "/proposals_assets/portfolio/reel/interior.mp4",
    poster: "/proposals_assets/listings/pedralbes/cinematic/interior-poster.jpg",
  },
  {
    id: "light",
    tag: "نور در طول روز",
    title: "از سپیده‌دم تا غروب",
    body: "مشاهده یک چشم‌انداز واحد در ساعات مختلف روز و بازی نور طبیعی در فضا.",
    video: "/proposals_assets/portfolio/pedralbes/preview.mp4",
    poster: "/proposals_assets/listings/pedralbes/light-of-day/golden.jpg",
  },
  {
    id: "walkthrough",
    tag: "مشخصات روی تصویر",
    title: "روایت متراژ و فضاها",
    body: "بیان دقیق متراژ، تعداد اتاق‌ها و قیمت هم‌زمان با نمایش واقعی هر اتاق.",
    video: "/proposals_assets/listings/premia/key-facts/walkthrough.mp4",
    poster: "/proposals_assets/listings/premia/key-facts/walkthrough-poster.jpg",
  },
  {
    id: "neighbourhood",
    tag: "بافت محله",
    title: "خیابانی که در آن زندگی می‌کنید",
    body: "آشنایی کامل خریدار با کوچه، دسترسی‌ها و حال‌وهوای محله پیش از بازدید حضوری.",
    video: "/proposals_assets/portfolio/reel/neighbourhood.mp4",
    poster: "/proposals_assets/listings/debeus/neighborhood/intro-poster.jpg",
  },
] as const;

export const ATICO_LIGHT_FRAMES = [
  {
    src: "/proposals_assets/listings/atico/light-of-day/dawn.jpg",
    alt: "نمای تراس در سپیده‌دم",
  },
  {
    src: "/proposals_assets/listings/atico/light-of-day/noon.jpg",
    alt: "نمای تراس در میانه روز",
  },
  {
    src: "/proposals_assets/listings/atico/light-of-day/golden.jpg",
    alt: "نمای تراس در ساعت طلایی غروب",
  },
  {
    src: "/proposals_assets/listings/atico/light-of-day/night.jpg",
    alt: "نمای تراس در شب",
  },
] as const;

export const RENOVATION_RENDER_FRAMES = [
  {
    src: "/proposals_assets/listings/pedralbes/renovated/terrace.jpg",
    alt: "رندر بازسازی‌شده تراس در نور غروب",
  },
  {
    src: "/proposals_assets/listings/pedralbes/renovated/living.jpg",
    alt: "رندر بازسازی‌شده سالن پذیرایی با چیدمان کامل",
  },
  {
    src: "/proposals_assets/listings/pedralbes/renovated/dining.jpg",
    alt: "رندر بازسازی‌شده فضای ناهارخوری",
  },
] as const;

export const VIRTUAL_STAGING_FRAMES = [
  {
    src: "/proposals_assets/listings/premia/staged/living-before.webp",
    alt: "نمای واقعی اتاق خام و بدون مبلمان",
  },
  {
    src: "/proposals_assets/listings/premia/staged/living.webp",
    alt: "همان فضا با چیدمان و دکوراسیون سه‌بعدی",
  },
] as const;

export const FURNISHED_PLAN_FRAMES = [
  {
    src: "/proposals_assets/listings/atico/furnished-plan/plan3d.png",
    alt: "پلان سه‌بعدی مبله واحد تراس‌دار",
  },
  {
    src: "/proposals_assets/listings/promanglais/furnished-plan/plan3d.png",
    alt: "پلان سه‌بعدی مبله پنت‌هاوس ساحلی",
  },
  {
    src: "/proposals_assets/listings/pedralbes/furnished-plan/plan3d.png",
    alt: "پلان سه‌بعدی مبله واحد ۲۰۵ متری",
  },
  {
    src: "/proposals_assets/listings/premia/furnished-plan/plan3d.webp",
    alt: "پلان سه‌بعدی مبله واحد خانوادگی",
  },
] as const;

export const BY_THE_NUMBERS_STATS = [
  { n: "۱۷۵", u: "متر مربع زیربنای مفید" },
  { n: "۴۲ م", u: "ارزش پیشنهادی (تومان)" },
  { n: "۳", u: "اتاق خواب مستر و مهمان" },
] as const;

export const LISTING_IN_LANGUAGES = [
  { code: "FA", title: "واحد خانوادگی دلباز در نیاوران" },
  { code: "EN", title: "Family residence by the park" },
  { code: "AR", title: "شقة عائلية فاخرة بإطلالة مفتوحة" },
  { code: "FR", title: "Appartement familial lumineux" },
  { code: "DE", title: "Familienresidenz in Bestlage" },
  { code: "ES", title: "Residencia familiar con terraza" },
  { code: "+", title: "…و هر زبانی که سرمایه‌گذار شما صحبت می‌کند." },
] as const;

export const FLOOR_PLAN_DEMO = {
  plan: "/proposals_assets/listings/premia/furnished-plan/plan3d.webp",
  planAlt: "پلان سه‌بعدی مبله واحد نیاوران از نمای بالا",
  rooms: [
    {
      id: "living",
      label: "پذیرایی",
      short: "پذیرایی",
      x: 44,
      y: 27,
      photo: "/proposals_assets/listings/premia/staged/living.webp",
      alt: "نمای سالن پذیرایی چیدمان‌شده",
    },
    {
      id: "dining",
      label: "ناهارخوری",
      short: "ناهارخوری",
      x: 78,
      y: 24,
      photo: "/proposals_assets/listings/premia/staged/living-2.webp",
      alt: "فضای ناهارخوری زیر سقف طاقی آجری",
    },
    {
      id: "master",
      label: "خواب مستر",
      short: "خواب ۱",
      x: 17,
      y: 24,
      photo: "/proposals_assets/listings/premia/staged/bedroom-1.webp",
      alt: "اتاق خواب مستر چیدمان‌شده",
    },
    {
      id: "bedroom2",
      label: "اتاق خواب ۲",
      short: "خواب ۲",
      x: 30,
      y: 71,
      photo: "/proposals_assets/listings/premia/staged/bedroom-2.webp",
      alt: "اتاق خواب دوم چیدمان‌شده",
    },
    {
      id: "bedroom3",
      label: "اتاق خواب ۳",
      short: "خواب ۳",
      x: 63,
      y: 71,
      photo: "/proposals_assets/listings/premia/staged/bedroom-3.webp",
      alt: "اتاق خواب سوم چیدمان‌شده",
    },
  ],
} as const;

export const LIGHT_SIMULATOR = [
  {
    id: "dawn",
    label: "سپیده‌دم",
    src: "/proposals_assets/listings/pedralbes/light-of-day/dawn.jpg",
    alt: "چشم‌انداز ملک در سپیده‌دم",
  },
  {
    id: "noon",
    label: "ظهر",
    src: "/proposals_assets/listings/pedralbes/light-of-day/noon.jpg",
    alt: "چشم‌انداز ملک در میانه روز",
  },
  {
    id: "golden",
    label: "ساعت طلایی",
    src: "/proposals_assets/listings/pedralbes/light-of-day/golden.jpg",
    alt: "چشم‌انداز ملک در ساعت طلایی غروب",
  },
  {
    id: "night",
    label: "شب",
    src: "/proposals_assets/listings/pedralbes/light-of-day/night.jpg",
    alt: "چشم‌انداز ملک در شب",
  },
] as const;

export const WOVEN_CHAPTERS = [
  {
    title: "رزرو بازدید واقعی، نه صرفاً تماشا",
    body: "دکمه رزرو بازدید در تمام طول گشت‌وگذار همراه خریدار است و در پایان به فرم هماهنگی زمان بازدید، تماس مستقیم واتس‌اپ و دانلود کاتالوگ PDF ملک ختم می‌شود.",
  },
  {
    title: "ملکی که به سوالات شما پاسخ می‌دهد",
    body: "مشاوره تخصصی آنلاین برای پاسخ به تمام جزئیات ملک — از جهت نور و نقشه تا امکانات مشاعات و وضعیت سند — بر اساس اطلاعات واقعی هر فایل.",
  },
  {
    title: "تمام جزئیات فنی و حقوقی در یک نگاه",
    body: "متراژ دقیق، سهم عرصه، سن بنا، مشاعات، پارکینگ و انباری و مشخصات تأسیسات در بخشی مجزا و شفاف ثبت شده‌اند تا تصمیم‌گیری با اطمینان کامل انجام شود.",
  },
  {
    title: "کوچه، محله و یک روز زندگی اینجا",
    body: "معرفی کامل بافت محله، دسترسی‌های پیاده و حال‌وهوای خیابان در ساعات مختلف شبانه‌روز — چون خریدار فقط متراژ نمی‌خرد، سبک زندگی را انتخاب می‌کند.",
  },
] as const;

export const OFFERS = [
  {
    num: "۰۱",
    title: "فروش انحصاری و حرفه‌ای ملک شما",
    body: "اگر مالک یک ملک خاص یا لوکس هستید، به‌جای آگهی‌های تکراری در دیوار و پلتفرم‌های عمومی، ملک شما را با تور سینمایی، پلان تعاملی و معرفی اختصاصی به خریداران واقعی عرضه می‌کنیم.",
  },
  {
    num: "۰۲",
    title: "مشاوره خرید و سرمایه‌گذاری مطمئن",
    body: "پیش از بازدید حضوری، تمام زوایای ملک، نورگیری در ساعات روز، پتانسیل بازسازی و جزئیات سند را به‌صورت شفاف بررسی کنید و تنها برای گزینه‌های قطعی وقت بگذارید.",
  },
  {
    num: "۰۳",
    title: "فروش پروژه‌های نوساز و پیش‌فروش",
    body: "سازندگان و سرمایه‌گذاران می‌توانند پیشرفت ساخت پروژه خود را فریم‌به‌فریم نمایش دهند؛ با امکان مقایسه واحدها، بررسی پلان طبقات و ثبت درخواست دقیق برای هر تیپ واحد.",
  },
] as const;

export const METRICS = [
  { value: "۶", label: "پروژه فعال" },
  { value: "۲۲", label: "واحد در یک مجموعه" },
  { value: "۶", label: "زبان پشتیبانی‌شده" },
  { value: "۱۶", label: "بخش معرفی هر ملک" },
] as const;

export const DELIVERABLES = [
  {
    title: "ورودی سینمایی تمام‌صفحه",
    body: "تصویر و ویدئوی باکیفیت از نمای اصلی و موقعیت ملک — اولین برخوردی که شأن و ارزش واقعی ملک را نشان می‌دهد.",
  },
  {
    title: "تور تصویری بخش‌بندی‌شده",
    body: "معرفی گام‌به‌گام فضاها از ورودی و لابی تا سالن پذیرایی، آشپزخانه، اتاق‌ها و تراس.",
  },
  {
    title: "پلان تعاملی طبقات",
    body: "نقشه دقیق مبله‌شده که با کلیک روی هر فضا، عکس واقعی همان بخش را نمایش می‌دهد.",
  },
  {
    title: "معرفی چندزبانه برای خریداران بین‌المللی",
    body: "امکان تغییر آنی زبان صفحه برای ایرانیان مقیم خارج و سرمایه‌گذاران بین‌المللی.",
  },
  {
    title: "هماهنگی سریع بازدید حضوری",
    body: "فرم اختصاصی رزرو بازدید به همراه اتصال مستقیم به واتس‌اپ و خط اختصاصی مشاور.",
  },
  {
    title: "هویت اختصاصی و اطلاعات شفاف",
    body: "ارائه شناسنامه کامل ملک، کاتالوگ قابل دانلود و پیگیری صفر تا صد مراحل قرارداد زیر نظر کارشناسان ما.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "گام ۰۱",
    title: "ثبت درخواست یا معرفی ملک",
    body: "مشخصات ملک مورد نظرتان را برای خرید یا فروش از طریق فرم یا واتس‌اپ با ما در میان بگذارید.",
  },
  {
    step: "گام ۰۲",
    title: "کارشناسی و تولید محتوای تخصصی",
    body: "تیم ما بازدید اولیه، عکاسی و فیلم‌برداری حرفه‌ای، طراحی پلان سه‌بعدی و قیمت‌گذاری دقیق را انجام می‌دهد.",
  },
  {
    step: "گام ۰۳",
    title: "بازدید هدفمند خریداران منتخب",
    body: "خریدار پس از بررسی کامل آنلاین ملک، تنها در صورت تطابق کامل برای بازدید حضوری هماهنگ می‌شود.",
  },
  {
    step: "گام ۰۴",
    title: "مذاکره و عقد قرارداد مطمئن",
    body: "بررسی حقوقی مدارک و سند، مدیریت مذاکره و همراهی کامل تا لحظه تنظیم مبایعه‌نامه و انتقال رسمی.",
  },
] as const;

export const FAQS = [
  {
    q: "چه تفاوتی بین املاک دیپ‌میست و آژانس‌های سنتی وجود دارد؟",
    a: "در دیپ‌میست هر ملک خاص به‌جای یک آگهی ساده در میان هزاران فایل تکراری، دارای یک معرفی اختصاصی شامل تور تصویری، پلان سه‌بعدی، شبیه‌ساز نور و شناسنامه فنی کامل است. این کار هم ارزش واقعی ملک شما را حفظ می‌کند و هم باعث می‌شود خریداران با آگاهی کامل پای بازدید بیایند.",
  },
  {
    q: "برای سپردن فایل فروش به شما چه مدارکی نیاز است؟",
    a: "مشخصات اولیه ملک و هماهنگی برای بازدید کارشناسی ما کافی است. عکاسی، تصویربرداری، طراحی پلان تعاملی و تدوین معرفی کامل ملک تماماً توسط تیم تخصصی ما انجام می‌شود.",
  },
  {
    q: "آیا امکان خرید و مشاوره برای ایرانیان مقیم خارج وجود دارد؟",
    a: "بله. تمام فایل‌های ویژه ما قابلیت نمایش چندزبانه و تور تصویری دقیق دارند تا خریداران و سرمایه‌گذاران از هر نقطه‌ای بتوانند با شفافیت کامل ملک را بررسی و با مشاوران ما ارتباط برقرار کنند.",
  },
  {
    q: "تورهای بازدید حضوری چگونه هماهنگ می‌شوند؟",
    a: "کافی است از طریق فرم انتهای صفحه یا واتس‌اپ کد یا نام ملک مورد نظر را ارسال کنید. مشاور اختصاصی همان فایل در کمتر از چند ساعت زمان بازدید را با شما و مالک هماهنگ می‌کند.",
  },
  {
    q: "آیا خدمات بازسازی و طراحی داخلی هم ارائه می‌دهید؟",
    a: "برای املاک کلنگی یا نیازمند نوسازی در مناطق ممتاز، تیم معماری همکار ما پیش از خرید، رندرهای دقیق از پتانسیل بازسازی‌شده همان فضاها را به شما نمایش می‌دهد تا با دید باز تصمیم بگیرید.",
  },
  {
    q: "در کدام مناطق فعالیت دارید؟",
    a: "تمرکز اصلی ما بر املاک ممتاز و لوکس شمال تهران (فرشته، الهیه، زعفرانیه، نیاوران، قیطریه و لواسان) و پروژه‌های خاص ساختمانی است.",
  },
  {
    q: "آیا سازندگان می‌توانند پروژه‌های نوساز را پیش‌فروش کنند؟",
    a: "بله؛ برای پروژه‌های نوساز یک صفحه جامع شامل تایم‌لاین پیشرفت ساخت، جدول مقایسه واحدها، پلان تمام تیپ‌ها و سیستم ثبت درخواست برای هر واحد طراحی و مدیریت می‌کنیم.",
  },
  {
    q: "استعلام اصالت سند و امور حقوقی قرارداد چگونه انجام می‌شود؟",
    a: "تمام معاملات زیر نظر کارشناسان حقوقی ملکی و با بررسی کامل مدارک مالکیت، استعلام‌های ثبتی و تنظیم قراردادهای شفاف و مطمئن انجام می‌گیرد.",
  },
  {
    q: "چطور می‌توانم از ارزش روز ملک خود مطلع شوم؟",
    a: "از طریق فرم درخواست مشاوره در پایین صفحه مشخصات ملک را ثبت کنید تا کارشناسان ما بر اساس معاملات واقعی منطقه، ارزیابی دقیق و رایگان به شما ارائه دهند.",
  },
] as const;

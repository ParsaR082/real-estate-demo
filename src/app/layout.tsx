import type { Metadata } from "next";
import localFont from "next/font/local";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const iranYekanX = localFont({
  src: [
    { path: "../fonts/IRANYekanX-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/IRANYekanX-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/IRANYekanX-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/IRANYekanX-DemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/IRANYekanX-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-iranyekan",
  display: "swap",
});

const kalameh = localFont({
  src: [
    { path: "../fonts/KalamehWeb-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/KalamehWeb-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/KalamehWeb-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/KalamehWeb-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../fonts/KalamehWeb-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-kalameh",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "عمارت دیپ‌میست — مشاوره و فروش املاک لوکس و پروژه‌های خاص",
  description:
    "تجربه‌ای متفاوت از بازدید و خرید املاک لوکس: تورهای تصویری سینمایی، پلان‌های سه‌بعدی تعاملی و معرفی اختصاصی هر ملک برای خریداران و سرمایه‌گذاران خاص.",
  robots: "index, follow",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "256x256", type: "image/x-icon" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "عمارت دیپ‌میست — مشاوره و فروش املاک لوکس و پروژه‌های خاص",
    description:
      "تجربه‌ای متفاوت از بازدید و خرید املاک لوکس: تورهای تصویری سینمایی، پلان‌های سه‌بعدی تعاملی و معرفی اختصاصی هر ملک.",
    siteName: "عمارت دیپ‌میست",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "عمارت دیپ‌میست — املاک لوکس و پروژه‌های خاص",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${iranYekanX.variable} ${kalameh.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

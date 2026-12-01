"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/data/siteData";

export function Header({ isSubpage = false }: { isSubpage?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const prefix = isSubpage ? "/" : "";

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6">
      <nav
        aria-label="منوی اصلی"
        className={`flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 sm:px-6 ${
          scrolled ? "glass" : ""
        }`}
      >
        <Link
          href={isSubpage ? "/" : "#top"}
          className="flex items-baseline gap-2 whitespace-nowrap text-sm font-medium tracking-tight"
        >
          <span aria-hidden="true" className="font-mono text-mist-brass">
            ◆
          </span>
          عمارت دیپ‌میست
        </Link>

        <div className="hidden items-center gap-6 md:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={`${prefix}${link.href}`}
              className={`link-wipe whitespace-nowrap text-[13px] font-medium text-mist-ivory/70 transition-colors hover:text-mist-ivory ${
                link.hideLg ? "max-lg:hidden" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href={`${prefix}#inquire`}
          data-track="cta_nav"
          className="whitespace-nowrap rounded-full bg-mist-ivory px-4 py-2 text-[13px] font-medium text-mist-black transition-colors hover:bg-mist-brass-bright sm:px-5"
        >
          <span className="lg:hidden">درخواست بازدید</span>
          <span className="hidden lg:inline">رزرو مشاوره و بازدید</span>
        </Link>
      </nav>
    </header>
  );
}

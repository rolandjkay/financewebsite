/** @jsxImportSource react */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function getLocaleFromPath(pathname) {
  if (!pathname) return "zh";
  if (pathname.startsWith("/en")) return "en";
  return "zh";
}

export default function Footer() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);

  return (
    <footer className="page-footer">
      <div className="page-footer-inner">
        <div>
          © {new Date().getFullYear()}{" "}
          {locale === "en" ? "UK Medical Consulting" : "英国医疗咨询协调"}.
        </div>
        <div className="footer-links">
          <Link href={locale === "en" ? "/en/how-it-works" : "/zh/how-it-works"}>
            {locale === "en" ? "How it works" : "服务流程"}
          </Link>
          <Link href={locale === "en" ? "/en/about" : "/zh/about"}>
            {locale === "en" ? "About" : "关于我"}
          </Link>
          <Link href={locale === "en" ? "/en/contact" : "/zh/contact"}>
            {locale === "en" ? "Contact" : "联系方式"}
          </Link>
          <Link href={locale === "en" ? "/en/disclaimer" : "/zh/disclaimer"}>
            {locale === "en" ? "Disclaimer" : "免责声明"}
          </Link>
          <Link href={locale === "en" ? "/en/privacy" : "/zh/privacy"}>
            {locale === "en" ? "Privacy" : "隐私声明"}
          </Link>
        </div>
      </div>
    </footer>
  );
}


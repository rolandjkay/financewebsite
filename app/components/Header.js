/** @jsxImportSource react */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItemsZh = [
  { href: "/zh", label: "首页" },
  { href: "/zh/services", label: "服务项目" },
  { href: "/zh/how-it-works", label: "服务流程" },
  { href: "/zh/about", label: "关于我" },
  { href: "/zh/contact", label: "联系方式" }
];

const navItemsEn = [
  { href: "/en", label: "Home" },
  { href: "/en/services", label: "Services" },
  { href: "/en/how-it-works", label: "How it works" },
  { href: "/en/about", label: "About" },
  { href: "/en/contact", label: "Contact" }
];

function getLocaleFromPath(pathname) {
  if (!pathname) return "zh";
  if (pathname.startsWith("/en")) return "en";
  return "zh";
}

export default function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const navItems = locale === "en" ? navItemsEn : navItemsZh;

  const switchTo =
    locale === "en"
      ? { href: pathname.replace("/en", "/zh") || "/zh", label: "中文" }
      : { href: pathname.replace("/zh", "/en") || "/en", label: "EN" };

  return (
    <header className="page-header">
      <div className="page-header-inner">
        <div className="brand">
          <span className="brand-title">
            {locale === "en" ? "UK Medical Consulting" : "英国医疗咨询协调"}
          </span>
          <span className="brand-subtitle">
            {locale === "en"
              ? "Support for Chinese patients accessing UK doctors"
              : "为中国患者对接英国医生与医疗服务"}
          </span>
        </div>

        <nav className="nav-links">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                "nav-link" + (pathname === item.href ? " active" : "")
              }
            >
              {item.label}
            </Link>
          ))}

          <div className="lang-switch">
            <Link
              href="/zh"
              className={locale === "zh" ? "active" : ""}
            >
              中文
            </Link>
            <Link
              href="/en"
              className={locale === "en" ? "active" : ""}
            >
              EN
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}


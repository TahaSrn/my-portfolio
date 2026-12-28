"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { ThemeToggle } from "./ThemeToggle";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function NavIcon({ href }: { href: string }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5 shrink-0",
  };

  if (href === "/") {
    return (
      <svg {...props}>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9" />
        <path d="M9 20v-6h6v6" />
      </svg>
    );
  }
  if (href === "/about") {
    return (
      <svg {...props}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>
    );
  }
  if (href === "/projects") {
    return (
      <svg {...props}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState({ left: 0, width: 0 });
  const [measured, setMeasured] = useState(false);
  const [nudge, setNudge] = useState({ x: 0, y: 0, rot: 0 });
  const [jellyKey, setJellyKey] = useState(0);
  const [langWobble, setLangWobble] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const prevPath = useRef(pathname);
  const prevLang = useRef(lang);

  const activeIndex = Math.max(
    0,
    t.nav.findIndex((item) => pathname === item.href),
  );

  useIsomorphicLayoutEffect(() => {
    const update = () => {
      const nav = navRef.current;
      const item = nav?.querySelector<HTMLElement>(
        `[data-nav-index="${activeIndex}"]`,
      );
      if (!nav || !item) return;
      const navRect = nav.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      setBubble({
        left: itemRect.left - navRect.left,
        width: itemRect.width,
      });
    };

    update();
    const frame = requestAnimationFrame(() => {
      update();
      setMeasured(true);
    });
    const observer = new ResizeObserver(update);
    if (navRef.current) observer.observe(navRef.current);
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [activeIndex, lang, pathname]);

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    const timer = setTimeout(() => setJellyKey((value) => value + 1), 500);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (prevLang.current === lang) return;
    prevLang.current = lang;
    setLangWobble(true);
    const timer = setTimeout(() => setLangWobble(false), 1150);
    return () => clearTimeout(timer);
  }, [lang]);

  const handleNavMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const bubbleCenter = bubble.left + bubble.width / 2;
    const dx = event.clientX - rect.left - bubbleCenter;
    const dy = event.clientY - (rect.top + rect.height / 2);
    const x = Math.max(-14, Math.min(14, dx * 0.09));
    const y = Math.max(-4, Math.min(4, dy * 0.14));
    setNudge({ x, y, rot: x * 0.25 });
  };

  return (
    <>
      <header className="glass-header fixed top-0 inset-x-0 z-50 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <span className="absolute -top-16 end-[15%] h-40 w-40 rounded-full bg-accent/[0.09] blur-3xl" />
          <span className="absolute -top-20 start-[25%] h-36 w-36 rounded-full bg-accent-2/[0.07] blur-3xl" />
        </div>
        <div className="relative mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8 lg:h-24">
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/mlogo-taha.png"
              alt={t.name}
              width={60}
              height={40}
              priority
              className="h-11 w-auto sm:h-14 object-contain"
            />
          </Link>

          <Link href="/" className="hidden items-center group lg:flex" onClick={() => setOpen(false)}>
            <Image
              src="/logo-taha.png"
              alt={t.name}
              width={64}
              height={61}
              priority
              className="h-16 w-auto sm:h-[72px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <nav
            ref={navRef}
            onMouseMove={handleNavMouseMove}
            onMouseLeave={() => setNudge({ x: 0, y: 0, rot: 0 })}
            className="nav-dock hidden lg:flex items-center gap-1"
          >
            <span
              className={`nav-bubble-track ${measured ? "is-ready" : ""}`}
              style={{
                left: bubble.left,
                width: bubble.width,
                opacity: measured ? 1 : 0,
                transform: `translate3d(${nudge.x}px, ${nudge.y}px, 0) rotate(${nudge.rot}deg)`,
              }}
            >
              <span
                key={jellyKey}
                className={`nav-bubble-body ${
                  jellyKey > 0 ? "is-wobbling" : ""
                }`}
              >
                <span className="nav-bubble-shine" />
                <span className="nav-bubble-glint" />
              </span>
            </span>
            {t.nav.map((item, index) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-nav-index={index}
                  className={`nav-link ${active ? "is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="contents lg:flex lg:items-center lg:gap-3">
            <ThemeToggle className="hidden h-11 w-11 lg:flex" />

            <div className="glass-pill lang-bubble relative grid h-9 w-[96px] grid-cols-2 items-center rounded-full p-[3px] sm:h-10 sm:w-[132px] lg:h-11 lg:w-[152px]">
              <span
                className={`glass-lang-thumb ${lang === "en" ? "is-en" : ""} ${
                  langWobble ? "is-wobbling" : ""
                }`}
              />
              <button
                onClick={() => setLang("fa")}
                className={`lang-fa relative z-10 h-full text-center text-[11px] font-semibold transition-colors duration-300 sm:text-xs lg:text-[13px] ${
                  lang === "fa" ? "text-[#0b1412]" : "text-muted hover:text-text"
                }`}
              >
                فارسی
              </button>
              <button
                onClick={() => setLang("en")}
                className={`relative z-10 h-full text-center text-[11px] font-semibold transition-colors duration-300 sm:text-xs lg:text-[13px] ${
                  lang === "en" ? "text-[#0b1412]" : "text-muted hover:text-text"
                }`}
              >
                EN
              </button>
            </div>

            <div className="flex items-center gap-1.5 lg:hidden">
              <ThemeToggle className="h-9 w-9 shrink-0 rounded-xl sm:h-10 sm:w-10" />
              <button
                onClick={() => setOpen((v) => !v)}
                className={`glass-pill relative flex h-9 w-9 items-center justify-center rounded-xl text-text transition-all duration-300 sm:h-10 sm:w-10 ${
                  open ? "border-accent/40 text-accent shadow-[0_0_24px_rgba(126,230,198,0.18)]" : ""
                }`}
                aria-label="Menu"
                aria-expanded={open}
              >
                <span className="flex flex-col items-center justify-center gap-[5px]">
                  <span
                    className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                      open ? "translate-y-[7px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
                      open ? "scale-x-0 opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                      open ? "-translate-y-[7px] -rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`mobile-glass-menu lg:hidden ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="mobile-glass-backdrop" onClick={() => setOpen(false)} />
        <div className="mobile-glass-sheet">
          <div className="mobile-glass-sheen" />
          <div className="mobile-glass-orb h-64 w-64 bg-accent/25 top-[-60px] end-[-60px]" />
          <div className="mobile-glass-orb h-56 w-56 bg-accent-2/20 bottom-[8%] start-[-60px]" />

          <div className="relative flex h-full flex-col px-6 pt-20 pb-10 overflow-y-auto">
            <div
              className="mobile-glass-link flex items-center justify-between gap-4"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <div>
                <p className="text-accent text-xl font-bold mb-1">{t.name}</p>
                <p className="text-muted text-sm">{t.role}</p>
              </div>
              <ThemeToggle className="h-10 w-10 shrink-0 rounded-2xl" />
            </div>

            <div className="divider-line my-7" />

            <nav className="flex flex-col gap-3">
              {t.nav.map((item, index) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    style={{ "--i": index + 1 } as React.CSSProperties}
                    className={`mobile-glass-link group flex items-center gap-4 rounded-2xl px-5 py-4 border backdrop-blur-md ${
                      active
                        ? "glass-nav-active text-accent"
                        : "bg-white/[0.05] border-white/[0.09] text-text hover:bg-white/[0.09] hover:border-accent/30"
                    }`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.06]">
                      <NavIcon href={item.href} />
                    </span>
                    <span className="text-lg font-semibold flex-1">{item.label}</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`text-accent/60 transition-transform duration-300 group-hover:translate-x-1 ${
                        lang === "fa" ? "rotate-180 group-hover:-translate-x-1" : ""
                      }`}
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}

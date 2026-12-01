"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/data/copy";
import { img } from "@/data/images";
import { categoryMedia, nav, site, waLink } from "@/data/site";
import { ArrowRight, ChevronDown, Close, Home, Menu, Phone, WhatsApp } from "./icons";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setMega(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open || mega;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid ? "bg-ink/92 shadow-[0_1px_0_rgba(255,255,255,.06)] backdrop-blur-xl" : "bg-transparent"
      }`}
      onMouseLeave={() => setMega(false)}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-0 lg:flex xl:gap-1">
          <Link
            href="/"
            aria-label="Home"
            aria-current={pathname === "/" ? "page" : undefined}
            onMouseEnter={() => setMega(false)}
            className={`mr-1 grid size-9 place-items-center rounded-full border transition-colors ${
              pathname === "/" ? "border-gold-500/50 text-gold-400" : "border-white/15 text-chalk/85 hover:border-gold-400 hover:text-gold-300"
            }`}
          >
            <Home className="size-[17px]" />
          </Link>
          {nav.map((item) =>
            item.href === "/products" ? (
              <div key={item.href} className="relative" onMouseEnter={() => setMega(true)}>
                <Link
                  href={item.href}
                  aria-expanded={mega}
                  onFocus={() => setMega(true)}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.86rem] xl:px-4 xl:text-[0.9rem] font-medium transition-colors ${
                    isActive(item.href) ? "text-gold-400" : "text-chalk/85 hover:text-chalk"
                  }`}
                >
                  {item.label}
                  <ChevronDown className={`size-4 transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />
                </Link>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setMega(false)}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-2 text-[0.86rem] xl:px-4 xl:text-[0.9rem] font-medium transition-colors ${
                  isActive(item.href) ? "text-gold-400" : "text-chalk/85 hover:text-chalk"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.88rem] font-medium text-chalk/85 transition-colors hover:text-gold-300 xl:flex"
          >
            <Phone className="size-4" /> {site.phone}
          </a>
          <Link
            href="/contact"
            className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-gold-500 px-5 text-[0.88rem] font-semibold text-ink transition-colors hover:bg-gold-400 sm:inline-flex"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-white/15 text-chalk transition-colors hover:border-gold-400 lg:hidden"
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <div
        className={`absolute inset-x-0 top-full hidden border-t border-white/5 bg-ink/97 backdrop-blur-xl transition-all duration-300 lg:block ${
          mega ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
        onMouseEnter={() => setMega(true)}
      >
        <div className="mx-auto grid max-w-[1320px] grid-cols-[1fr_2.2fr] gap-10 px-12 py-10">
          <div>
            <p className="eyebrow text-gold-400">Our range</p>
            <p className="display mt-4 text-4xl text-chalk">Natural stone, supplied and installed.</p>
            <Link href="/products" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-400 hover:text-gold-300">
              View all products <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className="grid grid-cols-3 gap-4">
            {categories.map((c) => {
              const cover = img[categoryMedia[c.slug].cover];
              return (
                <li key={c.slug}>
                  <Link href={`/products/${c.slug}`} className="group flex items-center gap-4 rounded-md p-2 transition-colors hover:bg-white/5">
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-[3px]">
                      <Image src={cover.src} alt="" fill sizes="64px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    </span>
                    <span>
                      <span className="block text-[0.95rem] font-semibold text-chalk group-hover:text-gold-300">{c.name}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-mist">{c.tagline}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

    </header>

      {/* Mobile menu — rendered outside <header> because the header's backdrop-filter
          would otherwise become the containing block for this fixed overlay. */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[var(--header-h)] z-[45] overflow-y-auto bg-ink transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col px-5 pb-10 pt-6 sm:px-8">
          <ul className="divide-y divide-white/8">
            <li className={open ? "rise" : ""} style={{ ["--d" as string]: "30ms" }}>
              <Link href="/" className="flex items-center justify-between py-4">
                <span className={`display flex items-center gap-3 text-[2rem] ${pathname === "/" ? "text-gold-400" : "text-chalk"}`}>
                  <Home className="size-6" /> Home
                </span>
                <ArrowRight className="size-5 text-gold-500" />
              </Link>
            </li>
            {nav.map((item, i) => (
              <li key={item.href} className={open ? "rise" : ""} style={{ ["--d" as string]: `${60 + i * 50}ms` }}>
                <Link href={item.href} className="flex items-center justify-between py-4">
                  <span className={`display text-[2rem] ${isActive(item.href) ? "text-gold-400" : "text-chalk"}`}>{item.label}</span>
                  <ArrowRight className="size-5 text-gold-500" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-8 text-gold-400">Products</p>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="block rounded-md border border-white/10 px-3 py-3 text-sm text-chalk/90">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid grid-cols-2 gap-3 pt-10">
            <a href={site.phoneHref} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 text-sm font-semibold text-chalk">
              <Phone className="size-4" /> Call
            </a>
            <a
              href={waLink("Hello Thaha Enterprises, I would like to enquire about natural stone.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1fa855] text-sm font-semibold text-white"
            >
              <WhatsApp className="size-4" /> WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

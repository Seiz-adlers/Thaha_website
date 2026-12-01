import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { img, type ImgKey } from "@/data/images";
import { ArrowRight, WhatsApp } from "./icons";
import Reveal from "./Reveal";
import { accents, type AccentKey } from "@/data/accents";
import { PatternArt, Strata, type PatternKind } from "./stone-art";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "light" | "dark" }) {
  const color = tone === "gold" ? "text-gold-700" : tone === "light" ? "text-gold-400" : "text-stone";
  return (
    <p className={`eyebrow flex items-center gap-3 ${color}`}>
      <span className="gold-rule" aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  dark = false,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center [&_.eyebrow]:justify-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow tone={dark ? "light" : "gold"}>{eyebrow}</Eyebrow>}
      <h2 className={`display mt-5 text-[2.35rem] sm:text-5xl lg:text-[3.6rem] ${dark ? "text-chalk" : "text-ink"}`}>{title}</h2>
      {body && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-mist" : "text-stone"} ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
          {body}
        </p>
      )}
    </Reveal>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "light" | "outline" | "outline-dark" | "whatsapp";
  className?: string;
  external?: boolean;
  icon?: "arrow" | "whatsapp" | "none";
};

export function Button({ href, children, variant = "gold", className = "", external, icon = "arrow" }: BtnProps) {
  const styles: Record<NonNullable<BtnProps["variant"]>, string> = {
    gold: "bg-gold-500 text-ink hover:bg-gold-400 shadow-[0_10px_30px_-12px_rgba(212,166,46,.7)]",
    light: "bg-chalk text-ink hover:bg-white",
    outline: "border border-white/30 text-chalk hover:border-gold-400 hover:text-gold-300",
    "outline-dark": "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-chalk",
    whatsapp: "bg-[#1fa855] text-white hover:bg-[#1b9a4d]",
  };
  const cls = `group inline-flex min-h-12 whitespace-nowrap items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[0.92rem] font-semibold tracking-wide transition-all duration-300 ${styles[variant]} ${className}`;
  const content = (
    <>
      {icon === "whatsapp" && <WhatsApp className="size-[18px]" />}
      <span>{children}</span>
      {icon === "arrow" && <ArrowRight className="size-[18px] transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/** Photo with fixed aspect box, cover crop and gentle hover zoom. */
export function Photo({
  k,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  reveal = true,
  hover = true,
  rounded = "rounded-[4px]",
}: {
  k: ImgKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  reveal?: boolean;
  hover?: boolean;
  rounded?: string;
}) {
  const i = img[k];
  const inner = (
    <Image
      src={i.src}
      alt={i.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${hover ? "transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]" : ""}`}
    />
  );
  if (!reveal) return <div className={`relative overflow-hidden bg-travertine ${rounded} ${className}`}>{inner}</div>;
  return (
    <Reveal variant="image" className={`relative overflow-hidden bg-travertine ${rounded} ${className}`}>
      {inner}
    </Reveal>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
  image,
  children,
  accent = "gold",
  pattern = "fan",
  strataFill = "var(--color-limestone)",
}: {
  eyebrow: string;
  title: ReactNode;
  body?: ReactNode;
  image: ImgKey;
  children?: ReactNode;
  accent?: AccentKey;
  pattern?: PatternKind;
  strataFill?: string;
}) {
  const i = img[image];
  const a = accents[accent];
  return (
    <section className="mesh-ink mesh-animate grain relative overflow-hidden pb-24 pt-[calc(var(--header-h)+3.5rem)] text-chalk sm:pb-32 sm:pt-[calc(var(--header-h)+5rem)]">
      <Image src={i.src} alt="" fill priority sizes="100vw" className="hero-zoom object-cover opacity-30 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/30" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden />
      <div
        className={`pointer-events-none absolute -right-10 top-0 hidden h-full w-[50%] opacity-45 [mask-image:linear-gradient(to_left,black_30%,transparent)] md:block ${accent === "gold" ? "text-gold-400" : a.textOnDark}`}
        aria-hidden
      >
        <PatternArt kind={pattern} className="size-full" strokeWidth={1.2} />
      </div>
      <span className={`absolute left-0 top-[var(--header-h)] h-1 w-24 sm:w-40 ${a.bg}`} aria-hidden />
      <Strata fill={strataFill} />
      <Container className="relative">
        <div className="rise max-w-3xl">
          <p className={`eyebrow flex items-center gap-3 ${accent === "gold" ? "text-gold-400" : a.textOnDark}`}>
            <span className="gold-rule" aria-hidden />
            {eyebrow}
          </p>
          <h1 className="display mt-6 text-[2.8rem] sm:text-6xl lg:text-7xl">{title}</h1>
          {body && <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{body}</p>}
          {children}
        </div>
      </Container>
    </section>
  );
}

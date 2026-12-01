import Link from "next/link";
import { categories } from "@/data/copy";
import { nav, site, waLink } from "@/data/site";
import { Container } from "./ui";
import { Mail, MapPin, Phone, WhatsApp } from "./icons";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="grain relative bg-ink pb-28 pt-20 text-chalk lg:pb-10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-mist">
              Natural stone supply and installation from Bengaluru since {site.since}. Cobbles, cladding, slabs, landscape and custom stone, delivered across India.
            </p>
            <div className="mt-7 flex gap-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-gold-400 hover:text-gold-300"
              >
                <WhatsApp className="size-[18px]" />
              </a>
              <a href={site.phoneHref} aria-label="Call" className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-gold-400 hover:text-gold-300">
                <Phone className="size-[18px]" />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Email" className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-gold-400 hover:text-gold-300">
                <Mail className="size-[18px]" />
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-gold-400">Products</p>
            <ul className="mt-5 space-y-3 text-[0.93rem]">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products/${c.slug}`} className="text-mist transition-colors hover:text-chalk">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold-400">Company</p>
            <ul className="mt-5 space-y-3 text-[0.93rem]">
              {nav
                .filter((n) => n.href !== "/products")
                .map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-mist transition-colors hover:text-chalk">
                      {n.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/privacy-policy" className="text-mist transition-colors hover:text-chalk">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold-400">Get in touch</p>
            <ul className="mt-5 space-y-4 text-[0.95rem]">
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 text-chalk transition-colors hover:text-gold-300">
                  <Phone className="mt-0.5 size-[18px] shrink-0 text-gold-500" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-3 break-all text-chalk transition-colors hover:text-gold-300">
                  <Mail className="mt-0.5 size-[18px] shrink-0 text-gold-500" /> {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-chalk">
                <MapPin className="mt-0.5 size-[18px] shrink-0 text-gold-500" /> {site.city} · Supplying across India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>All rates ex-factory · GST 5% · Transport extra</p>
        </div>
      </Container>
    </footer>
  );
}

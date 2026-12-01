import Image from "next/image";
import { testimonials } from "@/data/copy";
import { img, type ImgKey } from "@/data/images";
import { waLink } from "@/data/site";
import { Plus, Quote } from "./icons";
import Reveal from "./Reveal";
import { accentCycle, accents } from "@/data/accents";
import { PatternArt } from "./stone-art";
import { Button, Container, SectionHeading } from "./ui";

export function FaqList({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  return (
    <div className={`divide-y ${dark ? "divide-white/10 border-y border-white/10" : "divide-ink/10 border-y border-ink/10"}`}>
      {items.map((f, i) => (
        <Reveal key={f.q} delay={i * 40}>
          <details className="group py-1">
            <summary className="flex cursor-pointer items-start justify-between gap-6 py-5">
              <span className={`text-[1.05rem] font-semibold leading-snug sm:text-lg ${dark ? "text-chalk" : "text-ink"}`}>{f.q}</span>
              <span
                className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 group-open:rotate-45 ${
                  dark ? "border-white/20 text-gold-400 group-open:bg-gold-500 group-open:text-ink" : "border-ink/15 text-gold-700 group-open:bg-ink group-open:text-gold-400"
                }`}
              >
                <Plus className="size-4" />
              </span>
            </summary>
            <p className={`max-w-3xl pb-6 pr-12 leading-relaxed ${dark ? "text-mist" : "text-stone"}`}>{f.a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-chalk py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Client voices" title="Trusted on site, project after project" align="center" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 90} className={`relative flex h-full flex-col overflow-hidden rounded-md border border-ink/8 p-8 sm:p-9 ${accents[accentCycle[i % accentCycle.length]].soft}`}>
              <span className={`absolute inset-x-0 top-0 h-1 ${accents[accentCycle[i % accentCycle.length]].bg}`} aria-hidden />
              <Quote className={`size-9 ${accents[accentCycle[i % accentCycle.length]].text}`} />
              <p className="display mt-6 flex-1 text-[1.45rem] leading-snug text-ink">“{t.quote}”</p>
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-ink/10 pt-5">
                <div>
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-sm text-stone">{t.role}</p>
                </div>
                {t.sample && (
                  <span className="rounded-full bg-travertine px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-stone" title="Placeholder — to be replaced with a real client review">
                    Sample
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function CtaBand({
  title = "Start your stone project",
  body = "Share your drawings, site photos or a rough idea. We will advise on stone, finish and quantity, and send a clear quotation.",
  image = "cobbles/driveway-circle-pattern" as ImgKey,
}: {
  title?: string;
  body?: string;
  image?: ImgKey;
}) {
  const i = img[image];
  return (
    <section className="mesh-clay mesh-animate grain relative overflow-hidden py-24 text-chalk sm:py-32">
      <Image src={i.src} alt="" fill sizes="100vw" className="object-cover opacity-25 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2a120a] via-[#2a120a]/80 to-transparent" aria-hidden />
      <Reveal replay variant="none" className="pointer-events-none absolute -right-16 top-1/2 hidden size-[560px] -translate-y-1/2 text-gold-300/70 md:block">
        <PatternArt kind="circle" animate="view" className="size-full" />
      </Reveal>
      <Container className="relative">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-gold-300">
            <span className="gold-rule" /> Free consultation
          </p>
          <h2 className="display mt-5 text-[2.6rem] sm:text-6xl">{title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-chalk/75">{body}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact">Request a quotation</Button>
            <Button
              href={waLink("Hello Thaha Enterprises, I would like a quotation for a stone project.")}
              external
              variant="whatsapp"
              icon="whatsapp"
            >
              WhatsApp us
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

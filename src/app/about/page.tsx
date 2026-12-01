import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/sections";
import { Container, Photo, PageHero, SectionHeading } from "@/components/ui";
import { about, home, process, seo } from "@/data/copy";

export const metadata: Metadata = {
  title: seo.pages.about.title,
  description: seo.pages.about.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={about.eyebrow} title={about.title} image="cladding/arched-verandah" accent="sand" pattern="rubble" />

      <section className="py-20 sm:py-28">
        <Container className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Our story" title="Good stone, laid well" />
            <Reveal delay={100} className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-stone">
              {about.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={160} className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
              {[
                ["2000", "Established"],
                ["25+", "Years of experience"],
                ["India", "Supply & delivery"],
              ].map(([v, l]) => (
                <div key={l}>
                  <p className="font-display text-4xl text-ink">{v}</p>
                  <p className="mt-1 text-sm text-stone">{l}</p>
                </div>
              ))}
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Photo k="cobbles/fan-pattern-courtyard" className="row-span-2 aspect-[3/5]" sizes="(min-width:1024px) 24vw, 50vw" />
            <Photo k="delivery/cobbles-truck-load" className="aspect-square" sizes="(min-width:1024px) 22vw, 50vw" />
            <Photo k="slabs/slab-yard" className="aspect-square" sizes="(min-width:1024px) 22vw, 50vw" />
          </div>
        </Container>
      </section>

      <section className="bg-chalk py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="What we value" title="How we work with stone, and with you" align="center" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="rounded-md border border-ink/8 bg-limestone p-8">
                <span className="font-display text-4xl text-gold-700">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-stone">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="grain relative bg-navy-900 py-20 text-chalk sm:py-28">
        <Container>
          <SectionHeading dark eyebrow={process.eyebrow} title={process.title} body={process.intro} />
          <ol className="relative mt-16 space-y-0 border-l border-gold-500/30 pl-8 sm:pl-12 lg:ml-6">
            {process.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[calc(2rem+7px)] top-1.5 size-3.5 rotate-45 border border-gold-400 bg-navy-900 sm:-left-[calc(3rem+7px)]" />
                <span className="eyebrow text-gold-400">Step 0{i + 1}</span>
                <h3 className="display mt-2 text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-mist">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Industries" title={home.industries.title} />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-md bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {home.industries.items.map((it, i) => (
              <Reveal as="li" key={it.title} delay={(i % 3) * 70} className="bg-limestone p-8">
                <h3 className="text-lg font-semibold text-ink">{it.title}</h3>
                <p className="mt-2 leading-relaxed text-stone">{it.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title={home.cta.title} body={home.cta.body} image="cladding/pattern-showcase-wall" />
    </>
  );
}

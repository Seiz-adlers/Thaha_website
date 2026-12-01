import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CtaBand, FaqList, Testimonials } from "@/components/sections";
import { ArrowRight, ArrowUpRight, Clock, Layers, Ruler, Shield, Truck, Users } from "@/components/icons";
import { Button, Container, Eyebrow, Photo, SectionHeading } from "@/components/ui";
import { categories, faqs, home, process, stones } from "@/data/copy";
import { img } from "@/data/images";
import { FIXING, GST_RATE, fromPrice, inr, pricing, type StoneSlug } from "@/data/pricing";
import { categoryMedia, stoneMedia } from "@/data/site";

const whyIcons = [Layers, Users, Ruler, Truck, Clock, Shield];
const services = [
  "Cobblestone Paving",
  "Wall Cladding",
  "Pebble Stone Work",
  "Granite Slabs",
  "Kerb Stones",
  "Stone Benches",
  "Stepping Stones",
  "Stone Circles",
  "Pergolas & Gazebos",
  "Custom Stone Design",
];

export default function Home() {
  // Example estimate for the teaser card: Grey hand-cut, 140–160 mm, 60–80 mm, 500 sq ft, normal fixing
  const ex = pricing.grey["hand-cut"][1].options[1];
  const exArea = 500;
  const exMat = ex.perSqft * exArea;
  const exTotal = exMat + exMat * GST_RATE + FIXING.normal * exArea;

  return (
    <>
      {/* ── Hero ── */}
      <section className="grain relative overflow-hidden bg-ink text-chalk">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full bg-navy-700/40 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-60 -left-40 size-[520px] rounded-full bg-gold-600/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid min-h-[100svh] max-w-[1320px] items-center gap-12 px-5 pb-14 pt-[calc(var(--header-h)+2.5rem)] sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-12 lg:pb-20">
          <div>
            <div className="rise" style={{ ["--d" as string]: "100ms" }}>
              <Eyebrow tone="light">{home.hero.eyebrow}</Eyebrow>
            </div>
            <h1 className="display rise mt-7 text-[3.1rem] sm:text-7xl lg:text-[5.6rem]" style={{ ["--d" as string]: "220ms" }}>
              Stone that is <em className="text-gold-gradient pr-2 font-normal italic">laid</em> to last
            </h1>
            <p className="rise mt-7 max-w-xl text-[1.05rem] leading-relaxed text-mist sm:text-lg" style={{ ["--d" as string]: "340ms" }}>
              {home.hero.subtitle}
            </p>
            <div className="rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "460ms" }}>
              <Button href="/products">Explore products</Button>
              <Button href="/price-estimator" variant="outline">
                Estimate your cost
              </Button>
            </div>
            <dl className="rise mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8" style={{ ["--d" as string]: "580ms" }}>
              {[
                ["2000", "Established"],
                ["25+", "Years in stone"],
                ["Pan-India", "Supply & delivery"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-3xl text-chalk sm:text-4xl">{v}</dd>
                  <dd className="mt-1 text-xs text-mist sm:text-sm">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Mosaic */}
          <div className="relative grid h-[420px] grid-cols-[1.15fr_1fr] grid-rows-2 gap-3 sm:h-[560px] lg:h-[640px]">
            <div className="rise relative row-span-2 overflow-hidden rounded-[4px]" style={{ ["--d" as string]: "200ms" }}>
              <Image src={img["cobbles/fan-pattern-courtyard"].src} alt={img["cobbles/fan-pattern-courtyard"].alt} fill priority sizes="(min-width:1024px) 28vw, 55vw" className="hero-zoom object-cover" />
            </div>
            <div className="rise relative overflow-hidden rounded-[4px]" style={{ ["--d" as string]: "340ms" }}>
              <Image src={img["cobbles/driveway-porch"].src} alt={img["cobbles/driveway-porch"].alt} fill priority sizes="(min-width:1024px) 24vw, 45vw" className="hero-zoom object-cover" />
            </div>
            <div className="rise relative overflow-hidden rounded-[4px]" style={{ ["--d" as string]: "460ms" }}>
              <Image src={img["cladding/pattern-showcase-wall"].src} alt={img["cladding/pattern-showcase-wall"].alt} fill priority sizes="(min-width:1024px) 24vw, 45vw" className="hero-zoom object-cover" />
            </div>
            <div className="rise absolute -bottom-5 left-5 rounded-md border border-white/10 bg-ink/85 px-5 py-4 backdrop-blur-md sm:left-8" style={{ ["--d" as string]: "700ms" }}>
              <p className="eyebrow text-[0.6rem] text-gold-400">Cobbles from</p>
              <p className="mt-1 font-display text-3xl text-chalk">
                {inr(fromPrice())}
                <span className="ml-1 font-sans text-sm text-mist">/ sq ft</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services marquee ── */}
      <div className="overflow-hidden border-y border-gold-500/20 bg-navy-900 py-5" aria-label="Services">
        <div className="marquee flex w-max gap-10">
          {[...services, ...services].map((s, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl text-chalk/85" aria-hidden={i >= services.length}>
              {s}
              <span className="size-1.5 rotate-45 bg-gold-500" />
            </span>
          ))}
        </div>
      </div>

      {/* ── Intro ── */}
      <section className="py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow={home.intro.eyebrow} title={home.intro.title} />
            <Reveal delay={120} className="mt-7 space-y-5 text-[1.05rem] leading-relaxed text-stone">
              {home.intro.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={200} className="mt-9">
              <Link href="/about" className="group inline-flex items-center gap-2 font-semibold text-ink">
                <span className="border-b border-gold-500 pb-0.5">More about Thaha</span>
                <ArrowRight className="size-[18px] text-gold-700 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <div className="relative grid grid-cols-5 gap-4">
            <Photo k="cladding/entrance-facade" className="col-span-3 aspect-[3/4]" sizes="(min-width:1024px) 28vw, 60vw" />
            <div className="col-span-2 flex flex-col gap-4 pt-16">
              <Photo k="material/three-stone-samples" className="aspect-square" sizes="(min-width:1024px) 18vw, 40vw" />
              <Photo k="landscape/stone-circle" className="aspect-[4/5]" sizes="(min-width:1024px) 18vw, 40vw" />
            </div>
          </div>
        </Container>
      </section>

      {/* ── Categories ── */}
      <section className="bg-chalk py-24 sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow="Our range" title="Natural stone for every surface" body="Six product families, each available as supply only or supplied and installed by our own teams." />
            <Reveal>
              <Button href="/products" variant="outline-dark">
                All products
              </Button>
            </Reveal>
          </div>
          <ul className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3 lg:gap-5">
            {categories.map((c, i) => {
              const cover = img[categoryMedia[c.slug].cover];
              return (
                <Reveal as="li" key={c.slug} delay={(i % 3) * 90} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                  <Link href={`/products/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[4px] bg-ink">
                    <Image src={cover.src} alt={cover.alt} fill sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 78vw" className="object-cover opacity-90 transition-all duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05] group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                    <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/60 to-transparent" />
                    <span className="absolute left-6 top-6 font-display text-lg text-gold-300">0{i + 1}</span>
                    <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-white/25 text-chalk transition-all duration-500 group-hover:rotate-45 group-hover:border-gold-400 group-hover:bg-gold-500 group-hover:text-ink">
                      <ArrowUpRight className="size-5" />
                    </span>
                    <div className="absolute inset-x-6 bottom-6">
                      <h3 className="display text-[2rem] text-chalk">{c.name}</h3>
                      <p className="mt-2 text-sm text-chalk/75">{c.tagline}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ── Estimator teaser ── */}
      <section className="grain relative overflow-hidden bg-ink py-24 text-chalk sm:py-32">
        <div className="pointer-events-none absolute -right-32 top-10 size-[520px] rounded-full bg-gold-600/10 blur-3xl" aria-hidden />
        <Container className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading dark eyebrow={home.estimatorTeaser.eyebrow} title={home.estimatorTeaser.title} body={home.estimatorTeaser.body} />
            <Reveal delay={150} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/price-estimator">Open the estimator</Button>
              <Button href="/products/cobbles-pavers#rates" variant="outline">
                View full rate card
              </Button>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="mx-auto max-w-md rounded-md border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-9">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-gold-400">Sample estimate</p>
                <span className="rounded-full bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-300">Live rates</span>
              </div>
              <ul className="mt-7 space-y-3.5 text-[0.95rem]">
                {[
                  ["Stone", "Grey Cobble"],
                  ["Finish", "Natural Hand Cut"],
                  ["Size · Thickness", "140–160 · 60–80 mm"],
                  ["Area", `${exArea} sq ft`],
                  ["Rate", `${inr(ex.perSqft)} / sq ft`],
                  ["Installation", `Normal design (₹${FIXING.normal}/sq ft)`],
                ].map(([k, v]) => (
                  <li key={k} className="flex justify-between gap-4 border-b border-white/[0.06] pb-3.5">
                    <span className="text-mist">{k}</span>
                    <span className="text-right font-semibold">{v}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex items-end justify-between">
                <span className="text-sm text-mist">Incl. GST, ex-factory</span>
                <span className="text-gold-gradient font-display text-5xl leading-none">{inr(exTotal)}</span>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── Projects showcase ── */}
      <section className="py-24 sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow={home.projectsTeaser.eyebrow} title={home.projectsTeaser.title} body={home.projectsTeaser.body} />
            <Reveal>
              <Button href="/projects" variant="outline-dark">
                View all projects
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
            <Photo k="cobbles/driveway-porch" className="col-span-2 row-span-2 aspect-[4/3] lg:aspect-auto" sizes="(min-width:1024px) 50vw, 100vw" />
            <Photo k="cobbles/nested-squares" className="aspect-square" sizes="(min-width:1024px) 25vw, 50vw" />
            <Photo k="structures/stone-gazebo" className="aspect-square" sizes="(min-width:1024px) 25vw, 50vw" />
            <Photo k="cladding/mosaic-pattern-wall" className="aspect-square" sizes="(min-width:1024px) 25vw, 50vw" />
            <Photo k="furniture/park-benches" className="aspect-square" sizes="(min-width:1024px) 25vw, 50vw" />
          </div>
        </Container>
      </section>

      {/* ── Why us ── */}
      <section className="bg-chalk py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
            <SectionHeading eyebrow="Why Thaha" title={home.whyUs.title} />
            <Photo k="cladding/ledge-gold-cladding" className="mt-10 hidden aspect-[4/3] lg:block" sizes="30vw" />
          </div>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {home.whyUs.items.map((w, i) => {
              const Icon = whyIcons[i] ?? Shield;
              return (
                <Reveal as="li" key={w.title} delay={(i % 2) * 100}>
                  <span className="grid size-14 place-items-center rounded-full border border-gold-500/40 bg-limestone text-gold-700">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-ink">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-stone">{w.body}</p>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ── Process ── */}
      <section className="grain relative bg-navy-900 py-24 text-chalk sm:py-32">
        <Container>
          <SectionHeading dark eyebrow={process.eyebrow} title={process.title} body={process.intro} />
          <ol className="mt-16 grid gap-px overflow-hidden rounded-md bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {process.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 3) * 90} className="group bg-navy-900 p-8 transition-colors duration-500 hover:bg-navy-800 sm:p-10">
                <span className="font-display text-6xl text-gold-500/90 transition-colors group-hover:text-gold-400">0{i + 1}</span>
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ── Stone library ── */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="Stone library" title="Six granites, four finishes" body="Every cobble is available in hand-cut, machine-cut, flamed and bush-hammered finishes, in thickness bands from 40 to 100 mm." />
          <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
            {stones.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 80}>
                <Link href="/price-estimator" className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-travertine">
                    <Image src={img[stoneMedia[s.slug as StoneSlug]].src} alt={`${s.name} granite cobbles`} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-ink">{s.name}</h3>
                      <p className="text-sm text-stone">{s.tone}</p>
                    </div>
                    <p className="shrink-0 text-right">
                      <span className="block text-[0.65rem] uppercase tracking-wider text-stone">from</span>
                      <span className="font-display text-2xl text-ink">{inr(fromPrice(s.slug as StoneSlug))}</span>
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Industries ── */}
      <section className="bg-chalk py-24 sm:py-32">
        <Container className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Industries" title={home.industries.title} />
            <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {home.industries.items.map((it, i) => (
                <Reveal as="li" key={it.title} delay={i * 50} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                  <span className="font-display text-2xl text-gold-700">0{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{it.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-stone">{it.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <Photo k="cobbles/cobble-bridge-path" className="col-span-2 aspect-[16/10]" sizes="(min-width:1024px) 45vw, 100vw" />
            <Photo k="structures/stone-pergola" className="aspect-square" sizes="(min-width:1024px) 22vw, 50vw" />
            <Photo k="landscape/stepping-slabs-lawn" className="aspect-square" sizes="(min-width:1024px) 22vw, 50vw" />
          </div>
        </Container>
      </section>

      <Testimonials />

      {/* ── FAQ ── */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading eyebrow="FAQ" title="Questions, answered" body="Pricing, delivery, installation and care. If you need anything else, we are a call away." />
          <FaqList items={faqs.slice(0, 6)} />
        </Container>
      </section>

      <CtaBand title={home.cta.title} body={home.cta.body} />
    </>
  );
}

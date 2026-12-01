import Image from "next/image";
import Link from "next/link";
import PatternBook from "@/components/PatternBook";
import CountUp from "@/components/CountUp";
import HeroShowcase from "@/components/HeroShowcase";
import Reveal from "@/components/Reveal";
import { CtaBand, FaqList, Testimonials } from "@/components/sections";
import { PatternArt, SettField, Strata } from "@/components/stone-art";
import { ArrowRight, ArrowUpRight, Clock, Layers, Ruler, Shield, Truck, Users } from "@/components/icons";
import { Button, Container, Photo, SectionHeading } from "@/components/ui";
import { accentCycle, accents, categoryAccent, stoneHex } from "@/data/accents";
import { categories, faqs, home, stones } from "@/data/copy";
import { img, type ImgKey } from "@/data/images";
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
const serviceDots = ["bg-slate-500", "bg-terracotta-500", "bg-moss-500", "bg-sand-500", "bg-gold-500"];

/** Raw material close-ups: the texture of the yard */
const yard: { k: ImgKey; label: string }[] = [
  { k: "material/rough-cobbles", label: "Rough-split setts" },
  { k: "material/red-granite-samples", label: "Red granite" },
  { k: "material/bush-hammer-cobble", label: "Bush-hammered" },
  { k: "material/black-cobble-row", label: "Black granite" },
  { k: "material/yellow-cobble-heap", label: "Yellow cobbles" },
  { k: "material/granite-cubes", label: "Granite cubes" },
  { k: "material/rust-stone-block", label: "Rust stone" },
  { k: "material/granite-tile-samples", label: "Tile samples" },
  { k: "material/pink-cobble-heap", label: "Pink cobbles" },
  { k: "material/black-cobble-set", label: "Machine-cut black" },
  { k: "material/grey-cobble-heap", label: "Grey stockpile" },
  { k: "slabs/kerb-stones", label: "Kerb stones" },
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
      <section className="mesh-ink mesh-animate grain relative overflow-hidden text-chalk">
        {/* architectural hairline grid */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:calc(100%/6)_100%] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full text-gold-500/[0.11] [mask-image:radial-gradient(60%_70%_at_15%_45%,black,transparent)] lg:w-[60%]" aria-hidden>
          <PatternArt kind="fan" className="size-full" />
        </div>

        <div className="relative mx-auto grid min-h-[100svh] max-w-[1320px] items-center gap-14 px-5 pb-28 pt-[calc(var(--header-h)+3rem)] sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 xl:grid-cols-[1.08fr_1fr] lg:px-12 lg:pb-36">
          <Reveal replay variant="none">
            <p className="fade-up eyebrow flex items-center gap-3 text-gold-400" style={{ ["--ld" as string]: "80ms" }}>
              <span className="gold-rule" aria-hidden />
              {home.hero.eyebrow}
            </p>
            <h1 className="display mt-7 text-[3.3rem] leading-[0.98] sm:text-7xl lg:text-[4.9rem] xl:text-[6rem]">
              <span className="line-mask"><span style={{ ["--ld" as string]: "150ms" }}>Stone that is</span></span>
              <span className="line-mask">
                <span style={{ ["--ld" as string]: "300ms" }}>
                  <em className="text-gold-gradient pr-3 font-normal italic">laid</em>to last.
                </span>
              </span>
            </h1>
            <p className="fade-up mt-8 max-w-[34rem] text-[1.05rem] leading-relaxed text-chalk/70 sm:text-lg" style={{ ["--ld" as string]: "520ms" }}>
              {home.hero.subtitle}
            </p>
            <div className="fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={{ ["--ld" as string]: "650ms" }}>
              <Button href="/products">Explore products</Button>
              <Button href="/patterns" variant="outline">
                Browse the Pattern Book
              </Button>
            </div>

            <dl className="fade-up mt-14 grid max-w-[36rem] grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm" style={{ ["--ld" as string]: "800ms" }}>
              {[
                { n: 25, suf: "+", l: "Years", c: "bg-gold-500" },
                { n: 6, suf: "", l: "Granites", c: "bg-terracotta-500" },
                { n: 4, suf: "", l: "Finishes", c: "bg-moss-500" },
              ].map((x) => (
                <div key={x.l} className="px-4 py-5 sm:px-6">
                  <dt className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.14em] text-mist sm:text-xs">
                    <span className={`size-1.5 rounded-full ${x.c}`} aria-hidden />
                    {x.l}
                  </dt>
                  <dd className="mt-2 font-display text-4xl leading-none text-chalk sm:text-5xl">
                    <CountUp to={x.n} suffix={x.suf} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <HeroShowcase fromPrice={inr(fromPrice())} />
        </div>

        {/* scroll cue */}
        <div className="pointer-events-none absolute bottom-16 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex" aria-hidden>
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-chalk/50">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-white/10">
            <span className="scroll-cue absolute inset-0 bg-gold-400" />
          </span>
        </div>
        <Strata />
      </section>

      {/* ── Services marquee + yard textures ── */}
      <section aria-label="Services and materials" className="overflow-hidden pb-6 pt-4">
        <div className="marquee flex w-max gap-10 py-4">
          {[...services, ...services].map((s, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl text-ink/85 sm:text-[1.75rem]" aria-hidden={i >= services.length}>
              {s}
              <span className={`size-2 rotate-45 ${serviceDots[i % serviceDots.length]}`} />
            </span>
          ))}
        </div>
        <div className="marquee-rev mt-4 flex w-max gap-4">
          {[...yard, ...yard].map((y, i) => (
            <figure key={i} className="w-40 shrink-0 sm:w-48" aria-hidden={i >= yard.length}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-travertine">
                <Image src={img[y.k].src} alt={i < yard.length ? img[y.k].alt : ""} fill sizes="192px" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-stone">{y.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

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
            <Reveal replay variant="none" className="pointer-events-none absolute -left-8 -top-8 size-40 text-terracotta-500/45">
              <PatternArt kind="squares" animate="view" className="size-full" />
            </Reveal>
            <Photo k="cladding/entrance-facade" className="col-span-3 aspect-[3/4]" sizes="(min-width:1024px) 28vw, 60vw" />
            <div className="col-span-2 flex flex-col gap-4 pt-16">
              <Photo k="material/three-stone-samples" className="aspect-square" sizes="(min-width:1024px) 18vw, 40vw" />
              <Photo k="material/granite-cube-cross" className="aspect-[4/5]" sizes="(min-width:1024px) 18vw, 40vw" />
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
              const a = accents[categoryAccent[c.slug] ?? "gold"];
              return (
                <Reveal as="li" key={c.slug} delay={(i % 3) * 90} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                  <Link href={`/products/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[6px] bg-ink">
                    <Image src={cover.src} alt={cover.alt} fill sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 78vw" className="object-cover opacity-90 transition-all duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05] group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${a.tint} to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100`} />
                    <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/60 to-transparent" />
                    <span className={`absolute left-6 top-6 font-display text-lg ${a.textOnDark}`}>0{i + 1}</span>
                    <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-white/25 text-chalk transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-chalk group-hover:text-ink">
                      <ArrowUpRight className="size-5" />
                    </span>
                    <div className="absolute inset-x-6 bottom-6">
                      <span className={`mb-4 block h-1 w-10 rounded-full transition-all duration-500 group-hover:w-24 ${a.bg}`} />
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

      {/* ── Pattern Book ── */}
      <section className="mesh-moss grain relative overflow-hidden py-24 text-chalk sm:py-32">
        <Container className="relative">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              dark
              eyebrow="The Pattern Book"
              title={
                <>
                  Nine ways to <em className="text-gold-gradient pr-1 font-normal italic">lay</em> stone
                </>
              }
              body="Every pattern below is one our teams have laid. Pick one for your driveway, garden or wall, and we will plan it to your site."
            />
            <Reveal>
              <Button href="/patterns" variant="outline">
                Open the Pattern Book
              </Button>
            </Reveal>
          </div>
          <Reveal className="mt-14">
            <PatternBook dark />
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
            <Photo k="cladding/arched-verandah" className="col-span-2 row-span-2 aspect-[4/3] lg:aspect-auto" sizes="(min-width:1024px) 50vw, 100vw" />
            <Photo k="structures/stone-gazebo" className="aspect-square" sizes="(min-width:1024px) 25vw, 50vw" />
            <Photo k="cobbles/cross-circle-pattern" className="aspect-square" sizes="(min-width:1024px) 25vw, 50vw" />
            <Photo k="furniture/round-table-benches" className="aspect-square" sizes="(min-width:1024px) 25vw, 50vw" />
            <Photo k="landscape/diamond-slabs-lawn" className="aspect-square" sizes="(min-width:1024px) 25vw, 50vw" />
          </div>
        </Container>
      </section>

      {/* ── Estimator teaser ── */}
      <section className="mesh-ink mesh-animate grain relative overflow-hidden py-24 text-chalk sm:py-32">
        <Container className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading dark eyebrow={home.estimatorTeaser.eyebrow} title={home.estimatorTeaser.title} body={home.estimatorTeaser.body} />
            <Reveal delay={150} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/price-estimator">Open the estimator</Button>
              <Button href="/products/cobbles-pavers#rates" variant="outline">
                View full rate card
              </Button>
            </Reveal>
            <Reveal replay delay={250} className="mt-12 max-w-md">
              <SettField cols={16} rows={5} />
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-mist">Every piece counted: rates per sq ft and per piece</p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="relative mx-auto max-w-md overflow-hidden rounded-md border border-white/10 bg-white/[0.05] p-7 backdrop-blur-sm sm:p-9">
              <span className="absolute inset-x-0 top-0 flex h-1" aria-hidden>
                <span className="flex-1 bg-slate-500" />
                <span className="flex-1 bg-terracotta-500" />
                <span className="flex-1 bg-moss-500" />
                <span className="flex-1 bg-gold-500" />
              </span>
              <div className="flex items-center justify-between">
                <p className="eyebrow text-gold-400">Sample estimate</p>
                <span className="flex items-center gap-1.5 rounded-full bg-moss-500/20 px-3 py-1 text-xs font-semibold text-moss-300">
                  <span className="size-1.5 animate-pulse rounded-full bg-moss-300" /> Live rates
                </span>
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

      {/* ── Why us ── */}
      <section className="bg-chalk py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
            <SectionHeading eyebrow="Why Thaha" title={home.whyUs.title} />
            <Photo k="delivery/cobbles-truck-load" className="mt-10 hidden aspect-[4/3] lg:block" sizes="30vw" />
          </div>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {home.whyUs.items.map((w, i) => {
              const Icon = whyIcons[i] ?? Shield;
              const a = accents[accentCycle[i % accentCycle.length]];
              return (
                <Reveal as="li" key={w.title} delay={(i % 2) * 100}>
                  <span className={`grid size-14 place-items-center rounded-2xl border ${a.soft} ${a.ring} ${a.text}`}>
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

      {/* ── Stone library ── */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading eyebrow="Stone library" title="Six granites, four finishes" body="Every cobble is available in hand-cut, machine-cut, flamed and bush-hammered finishes, in thickness bands from 40 to 100 mm." />
          <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
            {stones.map((s, i) => {
              const hex = stoneHex[s.slug as StoneSlug];
              return (
                <Reveal as="li" key={s.slug} delay={(i % 3) * 80}>
                  <Link href="/price-estimator" className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-travertine">
                      <Image src={img[stoneMedia[s.slug as StoneSlug]].src} alt={`${s.name} granite cobbles`} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: hex }} aria-hidden />
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-1 size-4 shrink-0 rounded-full ring-2 ring-chalk shadow-[0_0_0_1px_rgba(1,15,46,.15)]" style={{ background: hex }} aria-hidden />
                        <div>
                          <h3 className="text-lg font-semibold text-ink">{s.name}</h3>
                          <p className="text-sm text-stone">{s.tone}</p>
                        </div>
                      </div>
                      <p className="shrink-0 text-right">
                        <span className="block text-[0.65rem] uppercase tracking-wider text-stone">from</span>
                        <span className="font-display text-2xl text-ink">{inr(fromPrice(s.slug as StoneSlug))}</span>
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ── Industries ── */}
      <section className="bg-slate-50 py-24 sm:py-32">
        <Container className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Industries" title={home.industries.title} />
            <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {home.industries.items.map((it, i) => (
                <Reveal as="li" key={it.title} delay={i * 50} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                  <span className={`font-display text-2xl ${accents[accentCycle[i % accentCycle.length]].text}`}>0{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{it.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-stone">{it.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <Photo k="structures/granite-posts-field" className="col-span-2 aspect-[16/10]" sizes="(min-width:1024px) 45vw, 100vw" />
            <Photo k="structures/stone-pergola" className="aspect-square" sizes="(min-width:1024px) 22vw, 50vw" />
            <Photo k="cladding/building-facade-cladding" className="aspect-square" sizes="(min-width:1024px) 22vw, 50vw" />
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

      <CtaBand title={home.cta.title} body={home.cta.body} image="cobbles/pathway-with-kerb" />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import PriceTable from "@/components/PriceTable";
import Reveal from "@/components/Reveal";
import { CtaBand, FaqList } from "@/components/sections";
import { ArrowRight, Check } from "@/components/icons";
import { Button, Container, PageHero, SectionHeading } from "@/components/ui";
import { categories } from "@/data/copy";
import { img } from "@/data/images";
import { fromPrice, inr } from "@/data/pricing";
import { categoryMedia, site, waLink } from "@/data/site";
import { accents, categoryAccent } from "@/data/accents";
import type { PatternKind } from "@/components/stone-art";

const categoryPattern: Record<string, PatternKind> = {
  "cobbles-pavers": "fan",
  "wall-cladding": "mosaic",
  "landscape-pebbles": "hex",
  "slabs-kerbs-steps": "bands",
  "stone-furniture": "rubble",
  "custom-stone": "circle",
};

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) return {};
  const cover = img[categoryMedia[slug].cover];
  return {
    title: `${c.name} in Bengaluru`,
    description: `${c.tagline}. ${c.description[0]}`.slice(0, 158),
    alternates: { canonical: `/products/${slug}` },
    openGraph: { images: [{ url: cover.src, alt: cover.alt }] },
  };
}

export default async function CategoryPage({ params }: Params) {
  const { slug } = await params;
  const idx = categories.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const c = categories[idx];
  const media = categoryMedia[slug];
  const isCobbles = slug === "cobbles-pavers";
  const ak = categoryAccent[slug] ?? "gold";
  const a = accents[ak];
  const others = categories.filter((x) => x.slug !== slug).slice(0, 3);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` },
      { "@type": "ListItem", position: 3, name: c.name, item: `${site.url}/products/${slug}` },
    ],
  };

  return (
    <>
      <PageHero eyebrow={`Products · 0${idx + 1}`} title={c.name} body={c.tagline} image={media.cover} accent={ak} pattern={categoryPattern[slug]} strataFill="var(--color-chalk)">
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href={`/contact?product=${encodeURIComponent(c.name)}`}>Request a quote</Button>
          {isCobbles ? (
            <Button href="/price-estimator" variant="outline">
              Estimate cost · from {inr(fromPrice())}/sq ft
            </Button>
          ) : (
            <Button href={waLink(`Hello Thaha Enterprises, I am interested in ${c.name}.`)} external variant="outline" icon="whatsapp">
              Ask on WhatsApp
            </Button>
          )}
        </div>
      </PageHero>

      <nav aria-label="Breadcrumb" className="border-b border-ink/8 bg-chalk">
        <Container>
          <ol className="flex items-center gap-2 py-4 text-sm text-stone">
            <li><Link href="/" className="hover:text-ink">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/products" className="hover:text-ink">Products</Link></li>
            <li aria-hidden>/</li>
            <li className="font-semibold text-ink" aria-current="page">{c.name}</li>
          </ol>
        </Container>
      </nav>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Overview" title={c.tagline} />
            <Reveal delay={100} className="mt-7 space-y-5 text-[1.05rem] leading-relaxed text-stone">
              {c.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={160} className="mt-10">
              <h3 className={`eyebrow ${a.text}`}>Applications</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {c.applications.map((app) => (
                  <li key={app} className="flex items-start gap-3 text-ink">
                    <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-chalk ${a.bg}`}><Check className="size-3.5" /></span> {app}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <Reveal className={`rounded-md border p-7 sm:p-8 ${a.soft} ${a.ring}`}>
              <h3 className={`eyebrow ${a.text}`}>Available finishes</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {c.finishes.map((f) => (
                  <li key={f} className="rounded-full bg-chalk px-3.5 py-1.5 text-sm font-medium text-ink shadow-[0_1px_0_rgba(1,15,46,.06)]">{f}</li>
                ))}
              </ul>
              <h3 className={`eyebrow mt-8 ${a.text}`}>Highlights</h3>
              <ul className="mt-5 space-y-3">
                {c.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[0.95rem] text-ink">
                    <span className={`mt-2 size-1.5 shrink-0 rotate-45 ${a.bg}`} /> {h}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="mesh-ink grain rounded-md p-7 text-chalk sm:p-8">
              <p className="eyebrow text-gold-400">Pricing</p>
              {isCobbles ? (
                <>
                  <p className="mt-3 font-display text-4xl">from {inr(fromPrice())}<span className="font-sans text-base text-mist"> / sq ft</span></p>
                  <p className="mt-3 text-sm leading-relaxed text-mist">Ex-factory. GST 5% and transport extra. See the full rate card below.</p>
                </>
              ) : (
                <>
                  <p className="mt-3 font-display text-3xl">Priced to your requirement</p>
                  <p className="mt-3 text-sm leading-relaxed text-mist">Rates depend on size, finish, thickness and quantity. Share your details for a clear, itemised quotation.</p>
                </>
              )}
              <Link href={`/contact?product=${encodeURIComponent(c.name)}`} className="group mt-6 inline-flex items-center gap-2 font-semibold text-gold-400 hover:text-gold-300">
                Get a quotation <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </aside>
        </Container>
      </section>

      {isCobbles && (
        <section id="rates" className="scroll-mt-24 bg-chalk py-20 sm:py-28">
          <Container>
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <SectionHeading eyebrow="Rate card" title="Transparent cobble pricing" body="Browse every stone, finish, size and thickness. Rates per piece and per square foot, ex-factory." />
              <Reveal>
                <Button href="/price-estimator" variant="outline-dark">
                  Calculate my project
                </Button>
              </Reveal>
            </div>
            <Reveal className="mt-12 rounded-md border border-ink/8 bg-limestone p-5 sm:p-8">
              <PriceTable />
            </Reveal>
          </Container>
        </section>
      )}

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Gallery" title={`${c.name} in place`} body="Work supplied and installed by our teams. Tap any image to view it larger." />
          <div className="mt-12">
            <Gallery items={[media.cover, ...media.gallery].map((k) => ({ img: k }))} />
          </div>
        </Container>
      </section>

      <section className="bg-chalk py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading eyebrow="FAQ" title={`About ${c.name.toLowerCase()}`} />
          <FaqList items={c.faqs} />
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Explore more" title="Other products" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {others.map((o, i) => {
              const cv = img[categoryMedia[o.slug].cover];
              return (
                <Reveal as="li" key={o.slug} delay={i * 80}>
                  <Link href={`/products/${o.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
                      <Image src={cv.src} alt={cv.alt} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <span className={`mt-5 block h-1 w-10 rounded-full transition-all duration-500 group-hover:w-20 ${accents[categoryAccent[o.slug] ?? "gold"].bg}`} />
                    <h3 className="mt-4 flex items-center justify-between text-xl font-semibold text-ink">
                      {o.name} <ArrowRight className="size-5 text-gold-700 transition-transform group-hover:translate-x-1" />
                    </h3>
                    <p className="mt-1 text-sm text-stone">{o.tagline}</p>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      <CtaBand image={media.gallery[0]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/sections";
import { ArrowRight } from "@/components/icons";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { categories, finishes, seo } from "@/data/copy";
import { img } from "@/data/images";
import { categoryMedia } from "@/data/site";

export const metadata: Metadata = {
  title: seo.pages.products.title,
  description: seo.pages.products.description,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Natural stone, from yard to site"
        body="Granite cobbles, cladding, slabs, kerbs, landscape stone and furniture. Choose supply only, or let our teams install it for you."
        image="material/grey-cobbles-crate"
        accent="terracotta"
        pattern="mosaic"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <ul className="space-y-20 sm:space-y-28">
            {categories.map((c, i) => {
              const m = categoryMedia[c.slug];
              const cover = img[m.cover];
              const second = img[m.gallery[0]];
              const flip = i % 2 === 1;
              return (
                <li key={c.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                  <Reveal variant="image" className={`relative grid grid-cols-5 gap-3 ${flip ? "lg:order-2" : ""}`}>
                    <Link href={`/products/${c.slug}`} className="group relative col-span-3 aspect-[4/5] overflow-hidden rounded-[4px]">
                      <Image src={cover.src} alt={cover.alt} fill sizes="(min-width:1024px) 28vw, 60vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </Link>
                    <Link href={`/products/${c.slug}`} className="group relative col-span-2 mt-16 aspect-[3/4] overflow-hidden rounded-[4px]">
                      <Image src={second.src} alt={second.alt} fill sizes="(min-width:1024px) 18vw, 40vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </Link>
                  </Reveal>
                  <Reveal>
                    <span className="font-display text-2xl text-gold-700">0{i + 1}</span>
                    <h2 className="display mt-3 text-[2.5rem] text-ink sm:text-5xl">{c.name}</h2>
                    <p className="mt-3 text-lg text-gold-700">{c.tagline}</p>
                    <p className="mt-6 leading-relaxed text-stone">{c.description[0]}</p>
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {c.applications.slice(0, 4).map((a) => (
                        <li key={a} className="rounded-full border border-ink/12 px-3.5 py-1.5 text-sm text-ink/80">
                          {a}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/products/${c.slug}`} className="group mt-9 inline-flex items-center gap-2 font-semibold text-ink">
                      <span className="border-b border-gold-500 pb-0.5">Explore {c.name}</span>
                      <ArrowRight className="size-[18px] text-gold-700 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-chalk py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Finishes" title="Four ways to finish granite" body="The finish changes how a stone looks, feels underfoot and performs in rain. Here is how they compare." />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {finishes.map((f, i) => (
              <Reveal as="li" key={f.slug} delay={i * 80} className="rounded-md border border-ink/8 bg-limestone p-7">
                <span className="font-display text-3xl text-gold-700">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{f.name}</h3>
                <p className="mt-1 text-sm font-medium text-gold-700">{f.short}</p>
                <p className="mt-4 text-[0.93rem] leading-relaxed text-stone">{f.description}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Estimator from "@/components/Estimator";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/sections";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { finishes, seo, stones } from "@/data/copy";
import { fromPrice, inr } from "@/data/pricing";

export const metadata: Metadata = {
  title: seo.pages.estimator.title,
  description: seo.pages.estimator.description,
  alternates: { canonical: "/price-estimator" },
};

export default function EstimatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Cobblestone Estimator"
        title="Know your cost in a minute"
        body={`Pick a stone, finish, size and thickness, enter your area, and see an instant estimate. Granite cobbles from ${inr(fromPrice())} per sq ft.`}
        image="material/black-cobble-layout"
        accent="slate"
        pattern="squares"
      />

      <section className="py-14 sm:py-20">
        <Container>
          <Estimator />
        </Container>
      </section>

      <section className="bg-chalk py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Choosing a stone" title="The granites" />
            <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {stones.map((s) => (
                <Reveal as="li" key={s.slug} className="py-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-semibold text-ink">{s.name}</h3>
                    <span className="text-sm text-gold-700">{s.tone}</span>
                  </div>
                  <p className="mt-2 leading-relaxed text-stone">{s.description}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Choosing a finish" title="The finishes" />
            <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {finishes.map((f) => (
                <Reveal as="li" key={f.slug} className="py-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-semibold text-ink">{f.name}</h3>
                    <span className="text-sm text-gold-700">{f.short}</span>
                  </div>
                  <p className="mt-2 leading-relaxed text-stone">{f.description}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand title="Want an exact figure?" body="Every site is different. Share your location and drawings, and we will confirm quantities, transport and a final quotation." />
    </>
  );
}

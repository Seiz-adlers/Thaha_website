import type { Metadata } from "next";
import Estimator from "@/components/Estimator";
import { CtaBand } from "@/components/sections";
import { Container, PageHero } from "@/components/ui";
import { seo } from "@/data/copy";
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

      <CtaBand title="Want an exact figure?" body="Every site is different. Share your location and drawings, and we will confirm quantities, transport and a final quotation." />
    </>
  );
}

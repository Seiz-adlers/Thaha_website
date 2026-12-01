import type { Metadata } from "next";
import Image from "next/image";
import PatternBook from "@/components/PatternBook";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/sections";
import { PatternArt } from "@/components/stone-art";
import { WhatsApp } from "@/components/icons";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { accents } from "@/data/accents";
import { img } from "@/data/images";
import { patterns } from "@/data/patterns";
import { waLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Pattern Book: stone paving and cladding patterns",
  description:
    "Fan, circle, nested squares, hexagon, grass-joint, crazy paving, mosaic and rubble. Stone laying patterns installed by Thaha Enterprises in Bengaluru.",
  alternates: { canonical: "/patterns" },
};

const families = ["Paving", "Landscape", "Walls"] as const;

export default function PatternsPage() {
  return (
    <>
      <PageHero
        eyebrow="Pattern Book"
        title="Ideas laid in stone"
        body="A reference library of the paving, landscape and wall patterns our teams lay. Save it, share it with your architect, and tell us which one you like."
        image="cobbles/fan-pattern-courtyard"
        accent="moss"
        pattern="hex"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Explore" title="Pick a pattern, see it built" body="Tap a pattern to see the layout as a drawing next to a real installation." />
          <Reveal className="mt-14">
            <PatternBook />
          </Reveal>
        </Container>
      </section>

      {families.map((fam, fi) => (
        <section key={fam} className={fi % 2 === 0 ? "bg-chalk py-20 sm:py-28" : "py-20 sm:py-28"}>
          <Container>
            <SectionHeading eyebrow={`${fam} patterns`} title={fam === "Walls" ? "For walls and pillars" : fam === "Landscape" ? "For gardens and lawns" : "For driveways and courtyards"} />
            <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {patterns
                .filter((p) => p.family === fam)
                .map((p, i) => {
                  const a = accents[p.accent];
                  const ph = img[p.photo];
                  return (
                    <Reveal as="li" key={p.kind} delay={i * 90} className={`group overflow-hidden rounded-md border ${a.ring} ${a.soft}`}>
                      <div className="relative grid aspect-[16/10] grid-cols-2">
                        <div className="relative overflow-hidden">
                          <Image src={ph.src} alt={ph.alt} fill sizes="(min-width:1024px) 16vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        </div>
                        <div className="relative bg-chalk/70" style={{ color: a.hex }}>
                          <PatternArt kind={p.kind} className="absolute inset-0 size-full p-4" strokeWidth={1.4} />
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="display text-[1.8rem] text-ink">{p.name}</h3>
                        <p className="mt-2 text-[0.95rem] leading-relaxed text-stone">{p.body}</p>
                        <p className="mt-3 text-sm text-ink/80">
                          <span className="font-semibold">Best for: </span>
                          {p.bestFor.join(", ")}
                        </p>
                        <a
                          href={waLink(`Hello Thaha Enterprises, I like the ${p.name} pattern. Can you share a quote?`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${a.text} hover:underline`}
                        >
                          <WhatsApp className="size-4" /> Ask about {p.name}
                        </a>
                      </div>
                    </Reveal>
                  );
                })}
            </ul>
          </Container>
        </section>
      ))}

      <CtaBand title="Have a pattern of your own?" body="Send us a sketch, a reference photo or your architect's drawing. We will suggest stone, finish and a layout, and quote it clearly." image="cobbles/two-tone-squares" />
    </>
  );
}

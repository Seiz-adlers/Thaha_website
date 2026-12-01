import type { Metadata } from "next";
import { Suspense } from "react";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import { FaqList } from "@/components/sections";
import { Mail, MapPin, Phone, WhatsApp } from "@/components/icons";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { contact, faqs, seo } from "@/data/copy";
import { site, waLink } from "@/data/site";

export const metadata: Metadata = {
  title: seo.pages.contact.title,
  description: seo.pages.contact.description,
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: WhatsApp, label: "WhatsApp", value: site.phone, href: waLink("Hello Thaha Enterprises, I would like to enquire about natural stone."), ext: true, note: "Fastest reply" },
  { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref, note: "Site visits & quotes" },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, note: "Drawings & documents" },
  { icon: MapPin, label: "Based in", value: site.city, note: "Supplying across India" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow={contact.eyebrow} title={contact.title} body={contact.body} image="landscape/stepping-slab-path" accent="moss" pattern="grass" />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Reach us" title="Talk to our team" body={contact.responseNote} />
            <ul className="mt-10 space-y-3">
              {channels.map((c, i) => {
                const Icon = c.icon;
                const inner = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-gold-400">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="eyebrow block text-[0.62rem] text-stone">{c.label}</span>
                      <span className="mt-1 block break-words font-semibold text-ink">{c.value}</span>
                    </span>
                    <span className="hidden text-xs text-gold-700 sm:block">{c.note}</span>
                  </>
                );
                return (
                  <Reveal as="li" key={c.label} delay={i * 60}>
                    {c.href ? (
                      <a
                        href={c.href}
                        {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-4 rounded-md border border-ink/8 bg-chalk p-4 transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_14px_30px_-20px_rgba(1,15,46,.5)]"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-md border border-ink/8 bg-chalk p-4">{inner}</div>
                    )}
                  </Reveal>
                );
              })}
            </ul>
          </div>

          <Reveal delay={120}>
            <h2 className="display mb-6 text-4xl text-ink">Request a quotation</h2>
            <Suspense fallback={<div className="h-[640px] animate-pulse rounded-md bg-chalk" />}>
              <QuoteForm />
            </Suspense>
          </Reveal>
        </Container>
      </section>

      <section className="bg-chalk py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading eyebrow="FAQ" title="Before you enquire" />
          <FaqList items={faqs} />
        </Container>
      </section>
    </>
  );
}

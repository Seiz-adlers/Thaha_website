import type { Metadata } from "next";
import { Suspense } from "react";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import { FaqList } from "@/components/sections";
import { ArrowUpRight, Instagram, Mail, Phone, WhatsApp } from "@/components/icons";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { contact, faqs, seo } from "@/data/copy";
import { site, waLink } from "@/data/site";

export const metadata: Metadata = {
  title: seo.pages.contact.title,
  description: seo.pages.contact.description,
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: WhatsApp, label: "WhatsApp", value: site.phone, href: waLink("Hello Thaha Enterprises, I would like to enquire about natural stone."), ext: true, note: "Fastest reply", chip: "bg-[#1fa855] text-white", badge: true },
  { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref, note: "Site visits & quotes", chip: "bg-slate-500 text-chalk" },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, note: "Drawings & documents", chip: "bg-terracotta-500 text-chalk", small: true },
  { icon: Instagram, label: "Instagram", value: site.instagramHandle, href: site.instagram, ext: true, note: "See our latest work", chip: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow={contact.eyebrow} title={contact.title} body={contact.body} image="landscape/stepping-slab-path" accent="moss" pattern="grass" />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.5fr] lg:gap-14">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <SectionHeading eyebrow="Reach us" title="Talk to our team" body={contact.responseNote} />
            <ul className="mt-10 space-y-3">
              {channels.map((c, i) => {
                const Icon = c.icon;
                const inner = (
                  <>
                    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${c.chip}`}>
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="eyebrow text-[0.6rem] text-stone">{c.label}</span>
                        {c.badge && <span className="rounded-full bg-[#1fa855]/12 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-[#15803d]">{c.note}</span>}
                      </span>
                      <span className={`mt-1 block font-semibold text-ink ${c.small ? "break-all text-[0.84rem] sm:break-normal sm:text-[0.92rem]" : "text-[1.05rem]"}`}>{c.value}</span>
                      {!c.badge && <span className="mt-0.5 block text-xs text-stone">{c.note}</span>}
                    </span>
                    {c.href && <ArrowUpRight className="hidden size-4 shrink-0 sm:block text-stone/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />}
                  </>
                );
                return (
                  <Reveal as="li" key={c.label} delay={i * 60}>
                    {c.href ? (
                      <a
                        href={c.href}
                        {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-4 rounded-2xl border border-ink/8 bg-chalk p-4 transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-[0_14px_30px_-20px_rgba(1,15,46,.5)]"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl border border-ink/8 bg-chalk p-4">{inner}</div>
                    )}
                  </Reveal>
                );
              })}
            </ul>
          </div>

          <Reveal delay={120}>
            <Suspense fallback={<div className="h-[900px] animate-pulse rounded-2xl bg-chalk" />}>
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

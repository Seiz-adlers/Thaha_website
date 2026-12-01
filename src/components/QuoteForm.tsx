"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { accents, type AccentKey } from "@/data/accents";
import { categories } from "@/data/copy";
import { site, waLink } from "@/data/site";
import { Building, Check, ChevronDown, Clock, Layers, Mail, MapPin, Message, Phone, Ruler, Truck, User, Users, WhatsApp } from "./icons";

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

const timelines = ["Immediately", "Within 1 month", "1–3 months", "Planning stage"];
const services = [
  { value: "Supply & installation", body: "We supply the stone and our teams lay it", icon: Users },
  { value: "Supply only", body: "Delivered to your site, ready for your crew", icon: Truck },
];

/** Floating-label input with a leading icon */
function Field({
  id,
  label,
  icon,
  error,
  hint,
  ...rest
}: {
  id: string;
  label: string;
  icon: ReactNode;
  error?: string;
  hint?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <div className="group relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone/70 transition-colors group-focus-within:text-gold-600">
          {icon}
        </span>
        <input
          id={id}
          name={id}
          placeholder={label}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
          className="peer h-12 w-full rounded-lg border border-ink/12 bg-white pl-10 pr-3 pt-3.5 text-[0.93rem] text-ink shadow-[0_1px_0_rgba(1,15,46,.04)] outline-none transition-all placeholder-transparent hover:border-ink/25 focus:border-gold-500 focus:shadow-[0_0_0_3px_rgba(212,166,46,.16)] aria-[invalid=true]:border-red-500 aria-[invalid=true]:shadow-[0_0_0_4px_rgba(220,38,38,.08)]"
          {...rest}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-10 top-1.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-stone transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-[0.9rem] peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-[0.6rem] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.12em] peer-focus:text-gold-700"
        >
          {label}
        </label>
      </div>
      {error ? (
        <p id={`${id}-err`} className="mt-1 flex items-center gap-1.5 text-xs font-medium text-red-700">
          <span className="grid size-3.5 place-items-center rounded-full bg-red-600 text-[0.6rem] font-bold text-white">!</span>
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-stone">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Compact select styled like Field, with a fixed small label */
function SelectField({ id, label, icon, children, ...rest }: { id: string; label: string; icon: ReactNode; children: ReactNode } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="group relative">
      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone/70 transition-colors group-focus-within:text-gold-600">{icon}</span>
      <select
        id={id}
        name={id}
        className="h-12 w-full cursor-pointer appearance-none rounded-lg border border-ink/12 bg-white pl-10 pr-9 pt-3.5 text-[0.93rem] text-ink shadow-[0_1px_0_rgba(1,15,46,.04)] outline-none transition-all hover:border-ink/25 focus:border-gold-500 focus:shadow-[0_0_0_3px_rgba(212,166,46,.16)]"
        {...rest}
      >
        {children}
      </select>
      <label htmlFor={id} className="pointer-events-none absolute left-10 top-1.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-stone group-focus-within:text-gold-700">
        {label}
      </label>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-stone" />
    </div>
  );
}

function Step({ n, title, accent, children }: { n: number; title: string; accent: AccentKey; children: ReactNode }) {
  const a = accents[accent];
  return (
    <fieldset className="relative">
      <legend className="mb-3 flex w-full items-center gap-2.5">
        <span className={`grid size-5 place-items-center rounded-full text-[0.62rem] font-bold text-chalk ${a.bg}`}>{n}</span>
        <span className="text-[0.85rem] font-semibold text-ink">{title}</span>
        <span className="h-px flex-1 bg-ink/8" aria-hidden />
      </legend>
      {children}
    </fieldset>
  );
}

export default function QuoteForm() {
  const params = useSearchParams();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);

  const presetProduct = params.get("product") ?? "";
  const presetDetails = params.get("details") ?? "";
  const presetKnown = categories.some((c) => c.name === presetProduct);

  function build(fd: FormData) {
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const lines = [
      `Name: ${get("name")}`,
      get("company") && `Company: ${get("company")}`,
      `Phone: ${get("phone")}`,
      get("email") && `Email: ${get("email")}`,
      get("product") && `Interested in: ${get("product")}`,
      get("location") && `Project location: ${get("location")}`,
      get("quantity") && `Area / quantity: ${get("quantity")}`,
      get("timeline") && `Timeline: ${get("timeline")}`,
      get("service") && `Service: ${get("service")}`,
      get("message") && `\nRequirements: ${get("message")}`,
    ].filter(Boolean);
    const body = `Hello Thaha Enterprises, I would like a quotation.\n\n${lines.join("\n")}`;
    return {
      wa: waLink(body),
      mail: `mailto:${site.email}?subject=${encodeURIComponent(`Quotation request — ${get("name")}`)}&body=${encodeURIComponent(body)}`,
    };
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").replace(/[\s-]/g, "");
    const email = String(fd.get("email") ?? "").trim();
    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^(\+?\d{10,13})$/.test(phone)) next.phone = "Please enter a valid phone number.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please check the email address.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    const links = build(fd);
    setSent(links);
    window.open(links.wa, "_blank", "noopener,noreferrer");
  }

  if (sent)
    return (
      <div className="overflow-hidden rounded-2xl border border-ink/8 bg-chalk shadow-[0_30px_60px_-40px_rgba(1,15,46,.45)]" role="status">
        <div className="flex h-1.5" aria-hidden>
          <span className="flex-1 bg-slate-500" />
          <span className="flex-1 bg-terracotta-500" />
          <span className="flex-1 bg-moss-500" />
          <span className="flex-1 bg-gold-500" />
        </div>
        <div className="p-8 text-center sm:p-12">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-moss-500 text-chalk shadow-[0_0_0_8px_rgba(93,122,78,.15)]">
            <Check className="size-8" strokeWidth={2.2} />
          </span>
          <h3 className="display mt-6 text-4xl text-ink">Your enquiry is ready</h3>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-stone">
            We opened WhatsApp with your details filled in. Press send there and our team will reply with guidance and a quotation.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={sent.wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1fa855] px-6 font-semibold text-white hover:bg-[#1b9a4d]">
              <WhatsApp className="size-[18px]" /> Open WhatsApp again
            </a>
            <a href={sent.mail} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/20 px-6 font-semibold text-ink hover:bg-ink hover:text-chalk">
              <Mail className="size-[18px]" /> Send by email instead
            </a>
          </div>
          <button type="button" onClick={() => setSent(null)} className="mt-6 text-sm font-semibold text-gold-700 underline-offset-4 hover:underline">
            Edit my details
          </button>
        </div>
      </div>
    );


  return (
    <form
      onSubmit={onSubmit}
      onInput={(e) => {
        const n = (e.target as HTMLInputElement).name as keyof Errors;
        if (errors[n])
          setErrors((prev) => {
            const next = { ...prev };
            delete next[n];
            return next;
          });
      }}
      noValidate
      className="overflow-hidden rounded-2xl border border-ink/8 bg-chalk shadow-[0_30px_60px_-40px_rgba(1,15,46,.45)]">
      {/* Header band */}
      <div className="mesh-ink grain relative overflow-hidden px-5 py-5 text-chalk sm:px-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-[0.62rem] text-gold-400">Free quotation</p>
            <h2 className="display mt-1.5 text-[1.75rem] leading-none sm:text-[2rem]">Request a quotation</h2>
          </div>
          <p className="text-sm text-chalk/70">Takes about a minute</p>
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.74rem] text-chalk/75">
          {["Itemised quote", "Site visit on request", "Details stay private"].map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <Check className="size-3.5 text-gold-400" strokeWidth={2.4} /> {t}
            </li>
          ))}
        </ul>
        <span className="absolute inset-x-0 bottom-0 flex h-1" aria-hidden>
          <span className="flex-1 bg-slate-500" />
          <span className="flex-1 bg-terracotta-500" />
          <span className="flex-1 bg-moss-500" />
        </span>
      </div>

      <div className="space-y-5 p-5 sm:p-7">
        <Step n={1} title="About you" accent="slate">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id="name" label="Full name *" autoComplete="name" icon={<User className="size-[18px]" />} error={errors.name} />
            <Field id="phone" label="Phone / WhatsApp *" type="tel" inputMode="tel" autoComplete="tel" icon={<Phone className="size-[18px]" />} error={errors.phone} />
            <Field id="email" label="Email (optional)" type="email" autoComplete="email" icon={<Mail className="size-[18px]" />} error={errors.email} />
            <Field id="company" label="Company (optional)" autoComplete="organization" icon={<Building className="size-[18px]" />} />
          </div>
        </Step>

        <Step n={2} title="Your project" accent="terracotta">
          <div className="grid gap-3 sm:grid-cols-2">
            <SelectField id="product" label="Product" icon={<Layers className="size-[18px]" />} defaultValue={presetKnown ? presetProduct : ""}>
              <option value="">Not sure yet</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name}
                </option>
              ))}
            </SelectField>
            <SelectField id="timeline" label="Needed" icon={<Clock className="size-[18px]" />} defaultValue="">
              <option value="">Flexible</option>
              {timelines.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </SelectField>
            <Field id="location" label="Project location" autoComplete="address-level2" icon={<MapPin className="size-[18px]" />} />
            <Field id="quantity" label="Area, e.g. 1,200 sq ft" icon={<Ruler className="size-[18px]" />} />
          </div>

          {/* Service: compact segmented toggle */}
          <div role="radiogroup" aria-label="Service required" className="mt-3 grid grid-cols-2 gap-1 rounded-lg border border-ink/12 bg-white p-1">
            {services.map((sv, i) => {
              const Icon = sv.icon;
              return (
                <label
                  key={sv.value}
                  title={sv.body}
                  className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md text-[0.85rem] font-semibold text-ink/70 transition-all hover:text-ink has-[:checked]:bg-terracotta-500 has-[:checked]:text-chalk has-[:checked]:shadow-[0_6px_14px_-8px_rgba(185,87,47,.8)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-500"
                >
                  <input type="radio" name="service" value={sv.value} defaultChecked={i === 0} className="sr-only" />
                  <Icon className="size-4" />
                  {sv.value}
                </label>
              );
            })}
          </div>
        </Step>

        <Step n={3} title="Anything else?" accent="moss">
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-[0.95rem] text-stone/70">
              <Message className="size-[18px]" />
            </span>
            <textarea
              id="message"
              name="message"
              rows={2}
              placeholder="Requirements"
              defaultValue={presetDetails}
              className="peer w-full resize-y rounded-lg border border-ink/12 bg-white pb-2.5 pl-10 pr-3 pt-6 text-[0.93rem] leading-relaxed text-ink outline-none transition-all placeholder-transparent hover:border-ink/25 focus:border-gold-500 focus:shadow-[0_0_0_4px_rgba(212,166,46,.16)]"
            />
            <label
              htmlFor="message"
              className="pointer-events-none absolute left-10 top-2 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-stone transition-all peer-placeholder-shown:top-[0.85rem] peer-placeholder-shown:text-[0.9rem] peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[0.6rem] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.12em] peer-focus:text-gold-700"
            >
              Tell us about your project
            </label>
          </div>
          <p className="mt-1.5 text-[0.72rem] text-stone">Share drawings or site photos on WhatsApp after you send.</p>
        </Step>

        <div>
          <button
            type="submit"
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#1fa855] px-8 text-[0.95rem] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(31,168,85,.6)] transition-all hover:-translate-y-0.5 hover:bg-[#1b9a4d]"
          >
            <WhatsApp className="size-5" /> Send enquiry on WhatsApp
          </button>
          <p className="mt-3 text-center text-[0.72rem] leading-relaxed text-stone">
            Prefer email? Write to{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-ink underline underline-offset-2">
              {site.email}
            </a>
            . Your details are only used to reply to you, see our{" "}
            <a href="/privacy-policy" className="underline underline-offset-2">
              privacy policy
            </a>
            .
          </p>
        </div>
      </div>
    </form>
  );
}

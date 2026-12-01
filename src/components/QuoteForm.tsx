"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { categories } from "@/data/copy";
import { site, waLink } from "@/data/site";
import { Check, Mail, WhatsApp } from "./icons";

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

const field =
  "peer h-14 w-full rounded-md border border-ink/15 bg-white px-4 pt-5 text-[0.98rem] text-ink outline-none transition-colors placeholder-transparent focus:border-gold-500 aria-[invalid=true]:border-red-600";
const label =
  "pointer-events-none absolute left-4 top-2 text-[0.7rem] font-semibold uppercase tracking-wider text-stone transition-all peer-placeholder-shown:top-[1.1rem] peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:font-medium peer-focus:top-2 peer-focus:text-[0.7rem] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider";

export default function QuoteForm() {
  const params = useSearchParams();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);

  const presetProduct = params.get("product") ?? "";
  const presetDetails = params.get("details") ?? "";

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
      <div className="rounded-md border border-ink/10 bg-chalk p-8 text-center sm:p-12" role="status">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-gold-500 text-ink">
          <Check className="size-8" strokeWidth={2.2} />
        </span>
        <h3 className="display mt-6 text-4xl text-ink">Your enquiry is ready</h3>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-stone">
          We opened WhatsApp with your details filled in. Press send there and our team will reply with guidance and a quotation.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={sent.wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1fa855] px-6 font-semibold text-white">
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
    );

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-md border border-ink/8 bg-chalk p-5 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <input id="name" name="name" autoComplete="name" placeholder="Full name" className={field} aria-invalid={!!errors.name} aria-describedby="name-err" />
          <label htmlFor="name" className={label}>Full name *</label>
          {errors.name && <p id="name-err" className="mt-1.5 text-xs font-medium text-red-700">{errors.name}</p>}
        </div>
        <div className="relative">
          <input id="company" name="company" autoComplete="organization" placeholder="Company" className={field} />
          <label htmlFor="company" className={label}>Company (optional)</label>
        </div>
        <div className="relative">
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Phone" className={field} aria-invalid={!!errors.phone} aria-describedby="phone-err" />
          <label htmlFor="phone" className={label}>Phone / WhatsApp *</label>
          {errors.phone && <p id="phone-err" className="mt-1.5 text-xs font-medium text-red-700">{errors.phone}</p>}
        </div>
        <div className="relative">
          <input id="email" name="email" type="email" autoComplete="email" placeholder="Email" className={field} aria-invalid={!!errors.email} aria-describedby="email-err" />
          <label htmlFor="email" className={label}>Email (optional)</label>
          {errors.email && <p id="email-err" className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>}
        </div>
        <div className="relative">
          <select id="product" name="product" defaultValue={presetProduct} className={`${field} appearance-none`}>
            <option value="">Not sure yet</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.name}>{c.name}</option>
            ))}
          </select>
          <label htmlFor="product" className="pointer-events-none absolute left-4 top-2 text-[0.7rem] font-semibold uppercase tracking-wider text-stone">Product</label>
        </div>
        <div className="relative">
          <input id="location" name="location" autoComplete="address-level2" placeholder="Location" className={field} />
          <label htmlFor="location" className={label}>Project location</label>
        </div>
        <div className="relative">
          <input id="quantity" name="quantity" placeholder="Area" className={field} />
          <label htmlFor="quantity" className={label}>Approx. area / quantity</label>
        </div>
        <div className="relative">
          <select id="timeline" name="timeline" defaultValue="" className={`${field} appearance-none`}>
            <option value="">Flexible</option>
            <option>Immediately</option>
            <option>Within 1 month</option>
            <option>1–3 months</option>
            <option>Planning stage</option>
          </select>
          <label htmlFor="timeline" className="pointer-events-none absolute left-4 top-2 text-[0.7rem] font-semibold uppercase tracking-wider text-stone">Timeline</label>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-3 text-sm font-semibold text-ink">Service required</legend>
        <div className="grid grid-cols-2 gap-2">
          {["Supply & installation", "Supply only"].map((s, i) => (
            <label key={s} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-ink/15 bg-white px-4 text-sm font-medium text-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-chalk">
              <input type="radio" name="service" value={s} defaultChecked={i === 0} className="accent-gold-500" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="relative mt-5">
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Requirements"
          defaultValue={presetDetails}
          className="peer w-full rounded-md border border-ink/15 bg-white px-4 pb-3 pt-7 text-[0.98rem] text-ink outline-none transition-colors placeholder-transparent focus:border-gold-500"
        />
        <label htmlFor="message" className={label}>Tell us about your project</label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ink px-8 text-[0.95rem] font-semibold text-chalk transition-colors hover:bg-navy-700"
      >
        <WhatsApp className="size-5 text-[#25d366]" /> Send enquiry via WhatsApp
      </button>
      <p className="mt-4 text-center text-xs leading-relaxed text-stone">
        Your details are only used to respond to your enquiry. See our{" "}
        <a href="/privacy-policy" className="underline underline-offset-2">privacy policy</a>.
      </p>
    </form>
  );
}

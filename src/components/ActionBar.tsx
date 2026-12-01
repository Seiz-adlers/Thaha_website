import Link from "next/link";
import { site, waLink } from "@/data/site";
import { Calculator, Phone, WhatsApp } from "./icons";

const WA_MSG = "Hello Thaha Enterprises, I would like to enquire about natural stone.";

/** Sticky contact bar on mobile + floating WhatsApp on desktop. */
export default function ActionBar() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-3">
          <a href={site.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-semibold text-chalk">
            <Phone className="size-5 text-gold-400" /> Call
          </a>
          <Link href="/price-estimator" className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-semibold text-chalk">
            <Calculator className="size-5 text-gold-400" /> Estimate
          </Link>
          <a
            href={waLink(WA_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 bg-[#1fa855] py-2.5 text-[0.7rem] font-semibold text-white"
          >
            <WhatsApp className="size-5" /> WhatsApp
          </a>
        </div>
      </div>

      <a
        href={waLink(WA_MSG)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-7 right-7 z-40 hidden items-center gap-3 rounded-full bg-[#1fa855] py-3.5 pl-4 pr-5 text-sm font-semibold text-white shadow-[0_18px_40px_-12px_rgba(31,168,85,.65)] transition-transform duration-300 hover:-translate-y-0.5 lg:flex"
      >
        <span className="relative grid place-items-center">
          <span className="absolute size-7 animate-ping rounded-full bg-white/30" aria-hidden />
          <WhatsApp className="relative size-6" />
        </span>
        Chat with us
      </a>
    </>
  );
}

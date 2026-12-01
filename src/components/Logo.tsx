import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div role="img" aria-label="Thaha Enterprises, since 2000" className={`flex shrink-0 select-none items-center gap-3 ${className}`}>
      <Image src="/images/brand/logo-mark.png" alt="" width={523} height={463} priority className="h-11 w-auto sm:h-12" />
      <span className="flex flex-col leading-none">
        <span className="text-gold-gradient text-[1.4rem] font-extrabold tracking-[0.04em] sm:text-[1.55rem]">THAHA</span>
        <span className="mt-1 text-[0.54rem] font-semibold tracking-[0.42em] text-chalk/85 sm:text-[0.58rem]">ENTERPRISES</span>
        <span className="mt-1.5 flex items-center gap-1.5 whitespace-nowrap text-[0.5rem] font-bold tracking-[0.32em] text-gold-400 sm:text-[0.54rem]">
          <span className="h-px w-3 bg-gold-500/70" aria-hidden />
          SINCE 2000
          <span className="h-px w-3 bg-gold-500/70" aria-hidden />
        </span>
      </span>
    </div>
  );
}

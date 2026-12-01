import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Thaha Enterprises — home" className={`group flex items-center gap-3 ${className}`}>
      <Image src="/images/brand/logo-mark.png" alt="" width={523} height={463} priority className="h-10 w-auto sm:h-11" />
      <span className="flex flex-col leading-none">
        <span className="text-gold-gradient text-[1.45rem] font-extrabold tracking-[0.04em] sm:text-[1.6rem]">THAHA</span>
        <span className="mt-1 text-[0.56rem] font-semibold tracking-[0.42em] text-chalk/85 sm:text-[0.6rem]">ENTERPRISES</span>
      </span>
    </Link>
  );
}

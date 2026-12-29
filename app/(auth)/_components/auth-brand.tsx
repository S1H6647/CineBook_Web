import Image from "next/image";
import Link from "next/link";

export function AuthBrand({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 ${className}`}>
      <Image src="/logo.png" alt="CineBook logo" width={40} height={41} priority />
      <span className="text-xs font-medium tracking-[0.24em] text-ink">CINEBOOK</span>
    </Link>
  );
}

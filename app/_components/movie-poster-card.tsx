import Image from "next/image";
import Link from "next/link";

type MoviePosterCardProps = {
  href: string;
  title: string;
  posterSrc: string;
  meta?: string;
  priority?: boolean;
  highlightBorder?: boolean;
};

const ease = "ease-[cubic-bezier(0.4,0,0.2,1)]";
const lift =
  "hover:-translate-y-1 focus-visible:-translate-y-1 motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0";
const border = "hover:border-accent focus-visible:border-accent";
const glow =
  "hover:shadow-[0_18px_40px_-12px_rgba(85,217,245,0.4),0_6px_16px_-4px_rgba(85,217,245,0.2)] focus-visible:shadow-[0_18px_40px_-12px_rgba(85,217,245,0.4),0_6px_16px_-4px_rgba(85,217,245,0.2)]";

export function MoviePosterCard({
  href,
  title,
  posterSrc,
  meta,
  priority = false,
  highlightBorder = true,
}: MoviePosterCardProps) {
  return (
    <Link
      href={href}
      className={`group block overflow-hidden rounded-lg border border-line bg-surface will-change-transform delay-0 transition-[transform,border-color,box-shadow] duration-300 ${ease} focus-visible:outline-none hover:delay-200 focus-visible:delay-200 motion-reduce:transition-none ${lift} ${highlightBorder ? border : ""} ${glow}`}
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-elevated">
        <Image
          src={posterSrc}
          alt={`${title} poster`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, 50vw"
          className={`object-cover will-change-transform delay-0 transition-transform duration-500 ${ease} group-hover:scale-[1.03] group-hover:delay-200 group-focus-visible:scale-[1.03] group-focus-visible:delay-200 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100`}
        />
      </div>
      <div className="space-y-1 p-3">
        <h3
          className={`text-base font-medium leading-[22px] text-ink delay-0 transition-colors duration-300 ${ease} group-hover:text-accent group-hover:delay-200 group-focus-visible:text-accent group-focus-visible:delay-200`}
        >
          {title}
        </h3>
        {meta && <p className="text-xs leading-4 text-muted">{meta}</p>}
      </div>
    </Link>
  );
}

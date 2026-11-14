import Link from "next/link";

type BrandProps = {
  href?: string;
  className?: string;
};

export default function Brand({ href = "/", className = "" }: BrandProps) {
  return (
    <Link href={href} aria-label="Devagowri Ocean View Service Villa home" className={`inline-flex flex-col leading-none ${className}`}>
      <span className="text-[10px] ml-0.5 font-medium uppercase tracking-[0.18em] text-primary">Devagowri</span>
      <span className="mt-0.5 font-serif text-[25px] tracking-[-0.045em] text-foreground">Ocean View</span>
      <span className="mt-1 text-[8px] ml-0.5 tracking-[0.24em] text-text-secondary">SERVICE VILLA</span>
    </Link>
  );
}

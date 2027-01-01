import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/constants/site";

export default function Brand() {
  return (
    <Link href="/" aria-label={`${SITE.name} home`} className="inline-flex items-center gap-3">
      <Image src="/logo-mark.png" alt="" width={327} height={160} className="h-9 w-auto md:h-10" />
      <span className="font-display text-[17px] leading-[1.1] md:text-lg">
        Devagowri
        <br />
        Ocean View
      </span>
    </Link>
  );
}

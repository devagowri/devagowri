import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageIntro title="We couldn't find that page">The address may have changed. The rooms and photos are still here.</PageIntro>
      <div className="wrap flex flex-wrap gap-3 pb-28">
        <Link href="/" className="button">
          Go to the homepage
        </Link>
        <Link href="/rooms" className="button button-quiet">
          See the rooms
        </Link>
      </div>
    </>
  );
}

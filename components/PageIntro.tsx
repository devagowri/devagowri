import type { ReactNode } from "react";

export default function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap pb-10 pt-12 md:pb-16 md:pt-20">
      <h1 className="max-w-[20ch]">{title}</h1>
      <p className="mt-5 max-w-[60ch] text-lg leading-8 text-soft">{children}</p>
    </div>
  );
}

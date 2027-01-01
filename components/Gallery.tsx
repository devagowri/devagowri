"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { galleryGroups } from "@/constants/gallery";

const photos = galleryGroups.flatMap((group) => group.photos);

export default function Gallery() {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  function show(src: string) {
    setIndex(photos.findIndex((photo) => photo.src === src));
    viewer.current?.showModal();
  }

  function move(step: number) {
    setIndex((value) => (value === null ? null : (value + step + photos.length) % photos.length));
  }

  return (
    <>
      {galleryGroups.map((group, groupIndex) => (
        <section key={group.title} className="mt-14 first:mt-0">
          <h2 className="mb-6 !text-[1.75rem]">{group.title}</h2>
          <div className="wall">
            {group.photos.map((photo, photoIndex) => (
              <button key={photo.src} type="button" onClick={() => show(photo.src)} aria-label={`Open photo: ${photo.alt}`}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  priority={groupIndex === 0 && photoIndex === 0}
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </button>
            ))}
          </div>
        </section>
      ))}

      <dialog
        ref={viewer}
        className="viewer"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="flex items-center justify-between px-4">
          <span className="tabular-nums text-white/75">
            {index === null ? "" : `${index + 1} of ${photos.length}`}
          </span>
          <button type="button" className="viewer-button" aria-label="Close photo viewer" onClick={() => viewer.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="relative">
          {current && <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />}
        </div>
        <div className="flex items-center justify-between gap-4 p-4">
          <button type="button" className="viewer-button" aria-label="Previous photo" onClick={() => move(-1)}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <p aria-live="polite" className="text-center text-white/90">
            {current?.alt}
          </p>
          <button type="button" className="viewer-button" aria-label="Next photo" onClick={() => move(1)}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}

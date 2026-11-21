"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";

const photos = [
  ["hero.jpg", "The villa at dusk", "THE STAY"],
  ["bathroom-window.jpeg", "A refreshing poolside escape", "DETAILS"],
  ["outdoor-garden-lounge.jpeg", "A sunny spot to unwind", "OUTDOORS"],
  ["bedroom1.jpg", "A restful room", "THE ROOMS"],
  ["tropical-pool.jpeg", "A refreshing dip", "POOL & GARDEN"],
  ["bedroom2.jpg", "A calm, comfortable stay", "THE ROOMS"],
  ["entrance.jpg", "A warm welcome", "THE STAY"],
  ["pool-patio-view.jpeg", "A relaxed afternoon by the pool", "POOL & GARDEN"],
  ["interior-lounge.jpeg", "A welcoming shared space", "THE STAY"],
  ["stair.jpg", "Inside the villa", "THE STAY"],
  ["interior-passage.jpeg", "A quiet corner inside", "THE STAY"],
  ["bathroom.jpg", "A fresh, simple bathroom", "DETAILS"],
  ["poolside-garden.jpeg", "A peaceful bedroom retreat", "POOL & GARDEN"],
  ["bedroom3.jpg", "Thoughtful room details", "THE ROOMS"],
  ["interior-guest-entry.jpeg", "A glimpse inside the villa", "THE STAY"],
  ["bathroom2.jpg", "Bright and welcoming", "DETAILS"],
  ["bedroom-window.jpeg", "A restful room with soft daylight", "THE ROOMS"],
  ["bedroom4.jpg", "A place to rest well", "THE ROOMS"],
  ["bedroom-sitting-area.jpeg", "A comfortable place to settle in", "THE ROOMS"],
  ["pool-palm-view.jpeg", "A peaceful pool beneath the palms", "POOL & GARDEN"],
  ["bedroom-sunlit.jpeg", "A quiet room to settle into", "THE ROOMS"],
  ["bathroom-vanity.jpeg", "Simple, considered details", "DETAILS"],
];

const previewPhotos = [photos[0], photos[2], photos[4], photos[13], photos[19]];

export default function Gallery({ full = false }: { full?: boolean }) {
  const displayedPhotos = full ? photos : previewPhotos;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto = selectedIndex === null ? null : displayedPhotos[selectedIndex];

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") setSelectedIndex((index) => index === null ? null : (index + 1) % displayedPhotos.length);
      if (event.key === "ArrowLeft") setSelectedIndex((index) => index === null ? null : (index - 1 + displayedPhotos.length) % displayedPhotos.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, displayedPhotos.length]);

  return (
    <section id="gallery" className="gallery-section px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="gallery-heading mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end">
          <div><span className="eyebrow">A CLOSER LOOK</span><h2 className="mt-3 font-serif text-4xl tracking-[-0.045em] sm:text-6xl">Little moments, <em className="font-normal text-[#a98558]">beautifully kept.</em></h2></div>
          {!full && <p className="max-w-xs text-sm leading-6 text-text-secondary">A few glimpses of the rooms, garden and slower days at Devagowri.</p>}
        </div>
        <div className={full ? "gallery-grid gallery-grid-full" : "gallery-grid gallery-grid-preview"}>
          {displayedPhotos.map(([src, title, category], index) => (
            <figure key={src} className={`gallery-card gallery-card-${index}`}>
              <button type="button" className="gallery-image" onClick={() => setSelectedIndex(index)} aria-label={`Expand photo: ${title}`}><Image src={`/${src}`} alt={title} fill priority={!full && index === 0} sizes={full ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" : "(max-width: 640px) 50vw, 40vw"} /></button>
              <figcaption><span>{category}</span><strong>{title}</strong><ArrowUpRight className="gallery-arrow" size={17} /></figcaption>
            </figure>
          ))}
        </div>
        {!full && <div className="mt-8 flex justify-center sm:mt-10"><Link href="/gallery" className="inline-flex items-center gap-3 bg-primary px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-primary-hover">View full gallery <ArrowRight size={16} /></Link></div>}
        {full && <p className="mt-8 text-center text-xs tracking-[0.12em] text-text-secondary">A LOOK AROUND DEVAGOWRI OCEAN VIEW</p>}
      </div>
      {selectedPhoto && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={`Photo viewer: ${selectedPhoto[1]}`} onClick={() => setSelectedIndex(null)}>
        <button type="button" className="lightbox-close" aria-label="Close photo viewer" onClick={() => setSelectedIndex(null)}><X size={21} /></button>
        <button type="button" className="lightbox-prev" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setSelectedIndex((index) => index === null ? null : (index - 1 + displayedPhotos.length) % displayedPhotos.length); }}><ArrowLeft size={20} /></button>
        <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
          <div className="lightbox-image"><Image src={`/${selectedPhoto[0]}`} alt={selectedPhoto[1]} fill sizes="100vw" priority /></div>
          <div className="lightbox-caption"><span>{selectedPhoto[2]} · {String(selectedIndex! + 1).padStart(2, "0")} / {String(displayedPhotos.length).padStart(2, "0")}</span><strong>{selectedPhoto[1]}</strong></div>
        </div>
        <button type="button" className="lightbox-next" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setSelectedIndex((index) => index === null ? null : (index + 1) % displayedPhotos.length); }}><ArrowRight size={20} /></button>
      </div>}
    </section>
  );
}


import Image from "next/image";
import Link from "next/link";
import { galleryGroups } from "@/constants/gallery";

const wanted = ["/tropical-pool.jpeg", "/pool-patio-view.jpeg", "/outdoor-garden-lounge.jpeg", "/bedroom4.jpg", "/interior-lounge.jpeg"];
const all = galleryGroups.flatMap((group) => group.photos);
const photos = wanted.flatMap((src) => all.filter((photo) => photo.src === src));

export default function GalleryPreview() {
  return (
    <section id="gallery" className="band overflow-hidden">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2>Around the garden and house</h2>
          <Link href="/gallery" className="link">
            Open the full gallery
          </Link>
        </div>
      </div>
      <div
        className="strip mt-10"
        tabIndex={0}
        role="region"
        aria-label="Photos of the homestay, scroll sideways"
      >
        {photos.map((photo) => (
          <div key={photo.src}>
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 768px) 90vw, 50vw" />
          </div>
        ))}
      </div>
    </section>
  );
}

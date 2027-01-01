import Image from "next/image";
import { Suspense } from "react";
import { Star } from "lucide-react";
import { connection } from "next/server";
import { getGoogleReviews, googlePlaceId, reviewsReady } from "@/lib/google-reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="inline-flex gap-0.5 text-[#b87a00]">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} size={18} strokeWidth={1.5} aria-hidden="true" fill={star <= Math.round(rating) ? "currentColor" : "none"} />
      ))}
    </span>
  );
}

async function ReviewsContent() {
  await connection();
  const data = await getGoogleReviews();
  if (!data) return null;

  return (
    <section id="reviews" className="band bg-mist">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2>What guests say on Google</h2>
            <p className="mt-4 flex flex-wrap items-center gap-3 text-lg">
              <span className="font-semibold tabular-nums">{data.rating.toFixed(1)}</span>
              <Stars rating={data.rating} />
              <a href={data.link} target="_blank" rel="noreferrer" className="link">
                {data.count.toLocaleString("en-IN")} reviews on Google Maps
              </a>
            </p>
          </div>
          <a
            href={`https://search.google.com/local/writereview?placeid=${encodeURIComponent(googlePlaceId)}`}
            target="_blank"
            rel="noreferrer"
            className="button"
          >
            Write a review
          </a>
        </div>
        <ul className="mt-10 gap-5 md:columns-2 lg:columns-3">
          {data.reviews.map((review) => (
            <li key={review.name} className="mb-5 break-inside-avoid rounded-xl bg-page p-6">
              <div className="flex items-center gap-3">
                {review.authorPhoto && (
                  <Image src={review.authorPhoto} alt="" width={40} height={40} unoptimized referrerPolicy="no-referrer" className="rounded-full" />
                )}
                <div className="min-w-0">
                  <a href={review.authorLink ?? data.link} target="_blank" rel="noreferrer" className="block truncate font-semibold hover:underline">
                    {review.author}
                  </a>
                  <span className="text-sm text-soft">{review.when}</span>
                </div>
              </div>
              <div className="mt-4">
                <Stars rating={review.rating} />
              </div>
              <p className="mt-2 line-clamp-[9] whitespace-pre-line text-soft">{review.text}</p>
              <a href={review.link ?? data.link} target="_blank" rel="noreferrer" className="link mt-3 inline-block text-sm">
                Read on Google Maps
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-soft">Reviews from Google Maps, chosen and ordered by Google</p>
      </div>
    </section>
  );
}

export default function GoogleReviews() {
  if (!reviewsReady) return null;
  return (
    <Suspense fallback={null}>
      <ReviewsContent />
    </Suspense>
  );
}

import "server-only";

export type GoogleReview = {
  name: string;
  rating: number;
  text: string;
  when: string;
  author: string;
  authorLink?: string;
  authorPhoto?: string;
  link?: string;
};

export type GoogleReviews = { rating: number; count: number; link: string; reviews: GoogleReview[] };

type PlaceResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    name: string;
    rating?: number;
    text?: { text?: string };
    relativePublishTimeDescription?: string;
    googleMapsUri?: string;
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  }[];
};

export const googlePlaceId = process.env.GOOGLE_PLACE_ID ?? "";

export const reviewsReady = Boolean(googlePlaceId && process.env.GOOGLE_PLACES_API_KEY);

export async function getGoogleReviews(): Promise<GoogleReviews | null> {
  try {
    const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(googlePlaceId)}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": process.env.GOOGLE_PLACES_API_KEY ?? "",
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      console.error(`Google reviews request failed with status ${response.status}`);
      return null;
    }
    const place = (await response.json()) as PlaceResponse;
    if (!place.rating || !place.userRatingCount || !place.googleMapsUri) return null;
    return {
      rating: place.rating,
      count: place.userRatingCount,
      link: place.googleMapsUri,
      reviews: (place.reviews ?? []).flatMap((review) => {
        const text = review.text?.text?.trim();
        const author = review.authorAttribution?.displayName;
        if (!text || !author || !review.rating) return [];
        return [
          {
            name: review.name,
            rating: review.rating,
            text,
            when: review.relativePublishTimeDescription ?? "",
            author,
            authorLink: review.authorAttribution?.uri,
            authorPhoto: review.authorAttribution?.photoUri,
            link: review.googleMapsUri,
          },
        ];
      }),
    };
  } catch (error) {
    console.error("Google reviews request failed", error instanceof Error ? error.name : "");
    return null;
  }
}

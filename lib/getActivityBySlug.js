
import { client } from "./sanity";

export async function getActivityBySlug(slug) {
  const query = `*[
    _type == "activity" &&
    slug.current == $slug &&
    published != false
  ][0]{
    _id,
    title,
    slug,
    category,
    location,
    shortDescription,

    heroImage,
    heroSubtitle,
    heroDescription,
    heroHighlights,
    heroButtonText,

    introHeading,
    mainImage,
    description,
    highlights,

    packages[]{
      name,
      image,
      description,
      duration,
      startTime,
      endTime,
      price,
      currency,
      priceDescription,
      features
    },

    bookingHeading,
    bookingDescription,
    enableDateSelection,
    enableGuestSelection,
    enablePickupLocation,
    bookingButtonText,

    includedHeading,
    includes,
    excludes,

    itineraryHeading,
    itinerary[]{
      title,
      description,
      image
    },

    galleryHeading,
    gallery,

    informationHeading,
    information,

    relatedActivities[]->{
      _id,
      title,
      slug,
      heroImage,
      shortDescription
    },

    seoTitle,
    seoDescription,
    seoImage
  }`;

  return await client.fetch(query, { slug });
}

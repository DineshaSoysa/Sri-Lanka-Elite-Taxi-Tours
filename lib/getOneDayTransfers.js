
import { client } from "./sanity";

export async function getOneDayTransfers() {
  const query = `*[_type == "transfer" && published == true]
    | order(displayOrder asc) {
      _id,
      title,
      "slug": slug.current,
      pickupLocation,
      dropoffLocation,
      shortDescription,
      headerImage,
      featuredImage,
      startingPrice,
      priceNote,
      duration,
      distance
    }`;

  return await client.fetch(query);
}

export async function getOneDayTransferBySlug(slug) {
  const query = `*[_type == "transfer" && slug.current == $slug && published == true][0] {
    _id,
    title,
    "slug": slug.current,
    pickupLocation,
    dropoffLocation,
    shortDescription,
    headerImage,
    featuredImage,
    startingPrice,
    priceNote,
    duration,
    distance,
    routeOverview,
    routeDescription,
    routeName,
    serviceBenefits,
    vehicleOptions[]{
      name,
      image,
      passengers,
      luggage,
      price,
      available
    },
    inclusions,
    exclusions,
    usefulInformation,
    customTransferMessage,
    gallery,
    faqs,
    seoTitle,
    seoDescription
  }`;

  return await client.fetch(query, { slug });
}

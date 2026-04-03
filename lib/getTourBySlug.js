import { client } from "./sanity";

export async function getTourBySlug(slug) {
  const query = `*[_type == "tour" && slug.current == $slug][0]{
    title,
    slug,
    price,
    duration,
    location,
    description,
    activities,
    itinerary,
    mainImage,
    gallery
  }`;

  return await client.fetch(query, { slug: slug });
}
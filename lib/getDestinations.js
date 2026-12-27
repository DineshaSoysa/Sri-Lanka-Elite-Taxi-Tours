import { client } from "./sanity";

export async function getDestinationBySlug(slug) {
  const query = `*[
    _type == "destination" &&
    slug.current == $slug &&
    published == true
  ][0] {
    _id,
    title,
    "slug": slug.current,
    region,
    shortDescription,

    heroImage,
    heroSubtitle,
    heroDescription,

    introHeading,
    description,
    mainImage,

    historyHeading,
    history,

    keyInformation[] {
      title,
      description
    },

    activities[]-> {
      _id,
      title,
      "slug": slug.current,
      category,
      location,
      shortDescription,
      heroImage,
      mainImage,
      heroSubtitle,
      packages[] {
        duration
      }
    },

    nearbyDestinations[]-> {
      _id,
      title,
      "slug": slug.current,
      region,
      shortDescription,
      heroImage
    },

    gallery,

    seoTitle,
    seoDescription,
    seoImage
  }`;

  return await client.fetch(query, { slug });
}

export async function getDestinations() {
  const query = `*[
    _type == "destination" &&
    published == true
  ] | order(displayOrder asc) {
    _id,
    title,
    "slug": slug.current,
    region,
    shortDescription,
    heroImage
  }`;

  return await client.fetch(query);
}
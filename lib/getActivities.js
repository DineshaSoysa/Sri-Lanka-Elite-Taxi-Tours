
import { client } from "./sanity";

export async function getActivities() {
  const query = `*[
    _type == "activity" &&
    published != false &&
    defined(slug.current)
  ] | order(featured desc, displayOrder asc, title asc) {
    _id,
    title,
    slug,
    category,
    location,
    shortDescription,
    heroImage,
    featured,
    heroHighlights[] {
      label
    },
    packages[] {
      name,
      duration,
      price,
      currency
    }
  }`;

  return await client.fetch(query);
}

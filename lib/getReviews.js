import { client } from "./sanity";

export async function getReviews() {
  return await client.fetch(`
    *[_type == "review"] {
      name,
      platform,
      rating,
      text,
      date,
      link
    }
  `);
}
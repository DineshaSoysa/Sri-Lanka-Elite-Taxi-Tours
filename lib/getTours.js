import { client } from "./sanity";

export async function getTours() {
  const query = `*[_type == "tour"]{
    title,
    slug,
    price,
    duration,
    location,
    mainImage
  }`;

  return await client.fetch(query);
}
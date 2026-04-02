import { client } from './sanity'

export async function getTours() {
  return await client.fetch(`
    *[_type == "tour"][0...6]{
      _id,
      name,
      price,
      duration,
      location,
      "imageUrl": image.asset->url
    }
  `)
}
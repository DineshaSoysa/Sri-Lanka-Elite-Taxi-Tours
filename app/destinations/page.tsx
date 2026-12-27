import Link from "next/link";
import { getDestinations } from "@/lib/getDestinations";
import { urlFor } from "@/lib/sanityImage";

export const revalidate = 60;

export default async function DestinationsPage() {
  const destinations = await getDestinations();

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[#071B33] px-6 py-20 text-center text-white">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D6B36A]">
          Explore Sri Lanka
        </p>

        <h1 className="font-serif text-4xl md:text-6xl">
          Discover Our Destinations
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-gray-300">
          Explore beautiful landscapes, cultural heritage and unforgettable
          experiences across Sri Lanka.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        {destinations?.length ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((destination: any) => {
              const slug =
                typeof destination.slug === "string"
                  ? destination.slug
                  : destination.slug?.current;

              const image = destination.heroImage || destination.mainImage;

              return (
                <Link
                  key={destination._id}
                  href={`/destinations/${slug}`}
                  className="group overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="h-64 overflow-hidden bg-gray-100">
                    {image && (
                      <img
                        src={urlFor(image).width(900).height(650).fit("crop").url()}
                        alt={destination.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="p-6">
                    <p className="mb-2 text-xs uppercase tracking-widest text-[#B18A45]">
                      {destination.region}
                    </p>

                    <h2 className="font-serif text-2xl text-[#071B33]">
                      {destination.title}
                    </h2>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
                      {destination.shortDescription}
                    </p>

                    <span className="mt-5 inline-block text-sm font-semibold text-[#B18A45]">
                      Explore Destination →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="py-16 text-center text-gray-500">
            No destinations are currently available.
          </p>
        )}
      </section>
    </main>
  );
}
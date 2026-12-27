
import { notFound } from "next/navigation";
import Link from "next/link";
import Reveal from "@/app/components/Reveal";
import { getDestinationBySlug } from "@/lib/getDestinations";
import { urlFor } from "@/lib/sanityImage";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);

  if (!destination) {
    return {
      title: "Destination Not Found | Sri Lanka Elite Taxi & Tours",
    };
  }

  return {
    title:
      destination.seoTitle ||
      `${destination.title} | Sri Lanka Elite Taxi & Tours`,
    description:
      destination.seoDescription ||
      destination.shortDescription ||
      "",
  };
}

export default async function DestinationDetailPage({ params }: Props) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);

  if (!destination) notFound();

  const heroImage = destination.heroImage
    ? urlFor(destination.heroImage).width(1800).url()
    : null;

  const mainImage = destination.mainImage
    ? urlFor(destination.mainImage).width(1200).url()
    : null;

  const activities = destination.activities || [];
  const nearbyDestinations = destination.nearbyDestinations || [];
  const gallery = destination.gallery || [];

  return (
    <main className="min-h-screen bg-white text-[#26364a]">

      {/* BREADCRUMB */}
      <Reveal>
        <div className="mx-auto max-w-7xl px-6 pt-4 pb-2">
          <div className="text-sm text-gray-500">
            <Link href="/" className="hover:text-[#b18b4e]">
              Home
            </Link>

            <span className="mx-2">/</span>

            <Link
              href="/destinations"
              className="hover:text-[#b18b4e]"
            >
              Destinations
            </Link>

            <span className="mx-2">/</span>

            <span className="text-[#26364a]">
              {destination.title}
            </span>
          </div>
        </div>
      </Reveal>

      {/* DESTINATION HERO */}
      <Reveal>
        <section className="bg-[#faf9f6]">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-7">

            {/* HERO TEXT */}
            <div className="py-2">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#b18b4e]">
                {destination.region || "Discover Sri Lanka"}
              </p>

              <h1 className="font-serif text-4xl leading-tight text-[#172a43] md:text-5xl">
                {destination.title}
              </h1>

              {destination.heroSubtitle && (
                <p className="mt-3 font-serif text-xl text-[#b18b4e]">
                  {destination.heroSubtitle}
                </p>
              )}

              <div className="mt-5 h-px w-16 bg-[#c9a96e]" />

              <p className="mt-5 max-w-xl text-base leading-7 text-gray-600">
                {destination.heroDescription ||
                  destination.shortDescription}
              </p>
            </div>

            {/* HERO IMAGE */}
            {heroImage && (
              <div className="overflow-hidden rounded-sm">
                <img
                  src={heroImage}
                  alt={destination.title}
                  className="h-[260px] w-full object-cover md:h-[340px]"
                />
              </div>
            )}

          </div>
        </section>
      </Reveal>

      {/* MAIN CONTENT */}
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-7 lg:grid-cols-[1fr_320px]">

        {/* LEFT CONTENT */}
        <div className="min-w-0 space-y-11">

          {/* INTRODUCTION */}
          {(destination.description || mainImage) && (
            <Reveal>
              <section>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                  Discover {destination.title}
                </p>

                <h2 className="font-serif text-3xl text-[#172a43]">
                  {destination.introHeading ||
                    `Discover ${destination.title}`}
                </h2>

                {destination.description && (
                  <p className="mt-3 whitespace-pre-line text-base leading-7 text-gray-600">
                    {destination.description}
                  </p>
                )}

                {mainImage && (
                  <img
                    src={mainImage}
                    alt={`${destination.title} landscape`}
                    className="mt-5 max-h-[360px] w-full rounded-sm object-cover"
                  />
                )}
              </section>
            </Reveal>
          )}

          {/* HISTORY */}
          {destination.history && (
            <Reveal>
              <section>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                  History & Heritage
                </p>

                <h2 className="font-serif text-3xl text-[#172a43]">
                  {destination.historyHeading ||
                    `The Story of ${destination.title}`}
                </h2>

                <p className="mt-3 whitespace-pre-line text-base leading-7 text-gray-600">
                  {destination.history}
                </p>
              </section>
            </Reveal>
          )}

          {/* THINGS TO DO */}
          {activities.length > 0 && (
            <section>
              <Reveal>
                <>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                    Explore Experiences
                  </p>

                  <h2 className="font-serif text-3xl text-[#172a43]">
                    Things to Do in {destination.title}
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600">
                    Discover memorable experiences and activities
                    available in and around {destination.title}.
                  </p>
                </>
              </Reveal>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">

                {activities.map((activity: any, index: number) => {
                  const activityImage =
                    activity.heroImage || activity.mainImage;

                  const activityImageUrl = activityImage
                    ? urlFor(activityImage).width(800).height(550).url()
                    : null;

                  const duration =
                    activity.packages?.find(
                      (item: any) => item.duration
                    )?.duration;

                  return (
                    <Reveal
                      key={activity._id}
                      delay={(index % 2) * 0.12}
                    >
                      <article className="group flex h-full flex-col overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">

                        <div className="h-[190px] overflow-hidden bg-[#f3f1ec]">
                          {activityImageUrl ? (
                            <img
                              src={activityImageUrl}
                              alt={activity.title}
                              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-sm text-gray-400">
                              Activity Image
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col p-5">

                          {activity.category && (
                            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b18b4e]">
                              {activity.category}
                            </p>
                          )}

                          <h3 className="mt-2 font-serif text-xl text-[#172a43]">
                            {activity.title}
                          </h3>

                          {activity.shortDescription && (
                            <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
                              {activity.shortDescription}
                            </p>
                          )}

                          {duration && (
                            <p className="mt-3 text-xs text-gray-500">
                              <span className="text-[#b18b4e]">
                                Duration:
                              </span>{" "}
                              {duration}
                            </p>
                          )}

                          <div className="mt-auto pt-5">
                            <Link
                              href={`/activities/${activity.slug}`}
                              className="inline-flex items-center border border-[#c9a96e] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#172a43] transition hover:bg-[#c9a96e]"
                            >
                              View Activity
                              <span className="ml-3 text-base">→</span>
                            </Link>
                          </div>

                        </div>
                      </article>
                    </Reveal>
                  );
                })}

              </div>
            </section>
          )}

          {/* EMPTY ACTIVITIES */}
          {activities.length === 0 && (
            <section>
              <Reveal>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                    Explore Experiences
                  </p>

                  <h2 className="font-serif text-3xl text-[#172a43]">
                    Things to Do in {destination.title}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    Experiences for this destination will be added soon.
                  </p>
                </div>
              </Reveal>
            </section>
          )}

          {/* GALLERY */}
          {gallery.length > 0 && (
            <section>
              <Reveal>
                <>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                    Moments to Remember
                  </p>

                  <h2 className="font-serif text-3xl text-[#172a43]">
                    {destination.title} Gallery
                  </h2>
                </>
              </Reveal>

              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                {gallery.map((image: any, index: number) => (
                  <Reveal
                    key={image._key || index}
                    delay={(index % 3) * 0.1}
                  >
                    <img
                      src={urlFor(image).width(600).url()}
                      alt={`${destination.title} gallery ${index + 1}`}
                      className="h-40 w-full rounded-sm object-cover md:h-48"
                    />
                  </Reveal>
                ))}
              </div>
            </section>
          )}

        </div>

        {/* RIGHT SIDEBAR */}
        <aside className="space-y-6">

          {/* KEY INFORMATION */}
          {destination.keyInformation?.length > 0 && (
            <Reveal>
              <div className="border border-gray-200 bg-[#fcfbf9] p-5">

                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                  Plan Your Visit
                </p>

                <h2 className="font-serif text-2xl text-[#172a43]">
                  Key Information
                </h2>

                <div className="mt-4 divide-y divide-gray-200">
                  {destination.keyInformation.map(
                    (item: any, index: number) => (
                      <div key={index} className="py-3">
                        <h3 className="text-sm font-semibold text-[#172a43]">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-gray-500">
                          {item.description}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </Reveal>
          )}

          {/* NEARBY DESTINATIONS */}
          {nearbyDestinations.length > 0 && (
            <Reveal>
              <div className="border border-gray-200 bg-[#fcfbf9] p-5">

                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                  Explore Nearby
                </p>

                <h2 className="font-serif text-2xl text-[#172a43]">
                  Nearby Destinations
                </h2>

                <div className="mt-4 space-y-4">
                  {nearbyDestinations.map((place: any) => {
                    const placeImage = place.heroImage
                      ? urlFor(place.heroImage).width(500).height(300).url()
                      : null;

                    return (
                      <Link
                        key={place._id}
                        href={`/destinations/${place.slug}`}
                        className="group block"
                      >
                        {placeImage && (
                          <div className="h-[130px] overflow-hidden">
                            <img
                              src={placeImage}
                              alt={place.title}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          </div>
                        )}

                        <h3 className="mt-2 font-serif text-lg text-[#172a43] transition group-hover:text-[#b18b4e]">
                          {place.title}
                        </h3>

                        {place.region && (
                          <p className="mt-1 text-xs text-gray-500">
                            {place.region}
                          </p>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          )}

          {/* WHATSAPP ENQUIRY */}
          <Reveal>
            <div className="bg-[#101f35] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c9a96e]">
                Explore Sri Lanka
              </p>

              <h2 className="mt-2 font-serif text-2xl text-white">
                Plan Your {destination.title} Visit
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-300">
                Let us help you arrange a comfortable journey
                to explore this beautiful destination.
              </p>

              <a
                href={`https://wa.me/94766310358?text=${encodeURIComponent(
                  `Hello Sri Lanka Elite Taxi & Tours,\n\nI would like to plan a visit to ${destination.title}. Please share more information about your travel services.\n\nThank you.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center border border-[#c9a96e] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#c9a96e] hover:text-[#101f35]"
              >
                Enquire on WhatsApp
                <span className="ml-3">→</span>
              </a>
            </div>
          </Reveal>

        </aside>

      </div>

    </main>
  );
}

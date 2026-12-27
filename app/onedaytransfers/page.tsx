
import Link from "next/link";
import { getOneDayTransfers } from "@/lib/getOneDayTransfers";
import { urlFor } from "@/lib/sanityImage";
import TransferSearchBar from "@/app/components/TransferSearchBar";
import Reveal from "@/app/components/Reveal";

export const metadata = {
  title: "Private Transfers in Sri Lanka | Sri Lanka Elite Taxi & Tours",
  description:
    "Explore private transfer routes across Sri Lanka with comfortable vehicles and professional drivers.",
};

export default async function OneDayTransfersPage() {
  const transfers = await getOneDayTransfers();

  const heroImage = transfers.find(
    (transfer: any) => transfer.headerImage
  )?.headerImage;

  const heroImageUrl = heroImage
    ? urlFor(heroImage).width(1800).url()
    : null;

  return (
    <main className="bg-white text-[#26364a]">

      {/* HERO SECTION */}
      <section
        className="transfer-hero-zoom relative flex min-h-[420px] items-center justify-center bg-[#101f35] bg-cover bg-center"
        style={
          heroImageUrl
            ? { backgroundImage: `url(${heroImageUrl})` }
            : undefined
        }
      >
        <div className="absolute inset-0 bg-[#101f35]/75" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 text-center">

          <Reveal>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#d2b477]">
              Sri Lanka Elite Taxi & Tours
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <h1 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
              Private Transfers Across Sri Lanka
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-200 md:text-base">
              Discover comfortable private journeys between Sri Lanka&apos;s
              beautiful destinations with reliable service and professional drivers.
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <div className="mx-auto mt-8 h-[2px] w-16 bg-[#d2b477]" />
          </Reveal>

        </div>
      </section>

      {/* TRANSFER SEARCH BAR */}
      <Reveal>
        <TransferSearchBar transfers={transfers} />
      </Reveal>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 pb-5 pt-16">

        <Reveal>
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#b18b4e]">
              Explore Our Routes
            </p>

            <h2 className="font-serif text-3xl text-[#172a43] md:text-4xl">
              Choose Your Journey
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600">
              Whether you are travelling from the airport or exploring
              another destination, choose a private transfer that suits
              your journey.
            </p>
          </div>
        </Reveal>

      </section>

      {/* TRANSFER CARDS */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-10">

        {transfers.length > 0 ? (

          <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {transfers.map((transfer: any, index: number) => {

              const image =
                transfer.headerImage || transfer.featuredImage;

              const imageUrl = image
                ? urlFor(image).width(900).height(650).url()
                : null;

              return (
                <Reveal
                  key={transfer._id}
                  delay={(index % 3) * 0.12}
                  className="h-full"
                >
                  <article className="group flex h-full flex-col overflow-hidden border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">

                    {/* CARD IMAGE */}
                    <div className="relative h-[235px] shrink-0 overflow-hidden bg-[#f3f1ec]">

                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={transfer.title}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-gray-400">
                          Route Image
                        </div>
                      )}

                      <div className="absolute bottom-0 left-0 bg-[#101f35] px-5 py-2 text-xs font-medium uppercase tracking-wider text-[#d2b477]">
                        Private Transfer
                      </div>

                    </div>

                    {/* CARD CONTENT */}
                    <div className="flex flex-1 flex-col p-6">

                      <p className="text-xs uppercase tracking-wider text-[#b18b4e]">
                        {transfer.pickupLocation}
                      </p>

                      <div className="my-2 flex items-center gap-3">
                        <span className="text-[#b18b4e]">↓</span>
                        <div className="h-px flex-1 bg-gray-200" />
                      </div>

                      <h3 className="font-serif text-2xl text-[#172a43]">
                        {transfer.dropoffLocation}
                      </h3>

                      {transfer.shortDescription && (
                        <p className="mt-4 line-clamp-3 text-sm leading-7 text-gray-500">
                          {transfer.shortDescription}
                        </p>
                      )}

                      {/* JOURNEY DETAILS */}
                      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-gray-100 pt-5">

                        {transfer.duration && (
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-gray-400">
                              Duration
                            </p>

                            <p className="mt-1 text-sm text-[#26364a]">
                              {transfer.duration}
                            </p>
                          </div>
                        )}

                        {transfer.distance && (
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-gray-400">
                              Distance
                            </p>

                            <p className="mt-1 text-sm text-[#26364a]">
                              {transfer.distance}
                            </p>
                          </div>
                        )}

                      </div>

                      {/* PRICE AND BUTTON */}
                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 pt-5">

                        <div>
                          {transfer.startingPrice != null ? (
                            <>
                              <p className="text-[10px] uppercase tracking-wider text-gray-400">
                                Starting From
                              </p>

                              <p className="mt-1 font-serif text-lg text-[#172a43]">
                                LKR{" "}
                                {transfer.startingPrice.toLocaleString("en-US")}
                              </p>
                            </>
                          ) : (
                            <p className="text-sm text-gray-500">
                              Price on enquiry
                            </p>
                          )}
                        </div>

                        <Link
                          href={`/onedaytransfers/${transfer.slug}`}
                          className="inline-flex shrink-0 items-center justify-center bg-[#101f35] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition duration-300 hover:bg-[#c9a96e] hover:text-[#101f35]"
                        >
                          View Details
                          <span className="ml-2 text-base">→</span>
                        </Link>

                      </div>

                    </div>
                  </article>
                </Reveal>
              );
            })}

          </div>

        ) : (

          <div className="py-20 text-center">
            <h3 className="font-serif text-2xl text-[#172a43]">
              Transfers Coming Soon
            </h3>

            <p className="mt-4 text-sm text-gray-500">
              We are preparing our private transfer routes.
              Please check back soon.
            </p>
          </div>

        )}

      </section>

      {/* CUSTOM TRANSFER CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-16">

        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-[#faf7f1] px-7 py-12 md:px-12 md:py-14">

            <div className="absolute bottom-0 right-0 h-full w-1/2 bg-gradient-to-l from-[#e8e1d5]/60 to-transparent" />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

              <div className="max-w-xl">

                <h2 className="font-serif text-3xl italic text-[#172a43] md:text-4xl">
                  Need a Different Route?
                </h2>

                <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
                  Let us know your pickup and drop-off locations, and we&apos;ll
                  arrange a comfortable, private transfer for you.
                </p>

              </div>

              <a
                href="https://wa.me/94766310358?text=Hello%20Sri%20Lanka%20Elite%20Taxi%20%26%20Tours%2C%20I%20would%20like%20to%20request%20a%20custom%20transfer.%20Please%20contact%20me."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-5 border border-[#b18b4e] px-7 py-4 font-serif text-base text-[#80520b] transition duration-300 hover:bg-[#c9a96e] hover:text-white"
              >
                Request a Custom Transfer
                <span className="text-xl">→</span>
              </a>

            </div>

          </div>
        </Reveal>

      </section>

    </main>
  );
}

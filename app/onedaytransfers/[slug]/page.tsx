import { notFound } from "next/navigation";
import TransferBookingPanel from "@/app/components/TransferBookingPanel";
import Reveal from "@/app/components/Reveal";
import Link from "next/link";
import { getOneDayTransferBySlug } from "@/lib/getOneDayTransfers";
import { urlFor } from "@/lib/sanityImage";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const transfer = await getOneDayTransferBySlug(slug);

  if (!transfer) {
    return { title: "Transfer Not Found | Sri Lanka Elite Taxi & Tours" };
  }

  return {
    title:
      transfer.seoTitle ||
      `${transfer.title} | Sri Lanka Elite Taxi & Tours`,
    description:
      transfer.seoDescription || transfer.shortDescription || "",
  };
}

export default async function OneDayTransferDetail({ params }: Props) {
  const { slug } = await params;
  const transfer = await getOneDayTransferBySlug(slug);

  if (!transfer) notFound();

  const headerImage = transfer.headerImage
    ? urlFor(transfer.headerImage).width(1100).url()
    : null;

  const featuredImage = transfer.featuredImage
    ? urlFor(transfer.featuredImage).width(1200).url()
    : null;

  const availableVehicles =
    transfer.vehicleOptions?.filter(
      (vehicle: any) => vehicle.available !== false
    ) || [];

  return (
    <main className="min-h-screen bg-white text-[#26364a]">

      {/* BREADCRUMB */}
      <Reveal>
        <div className="mx-auto max-w-7xl px-6 pt-8">
          <div className="text-sm text-gray-500">
            <Link href="/" className="hover:text-[#b18b4e]">
              Home
            </Link>

            <span className="mx-2">/</span>

            <Link
              href="/onedaytransfers"
              className="hover:text-[#b18b4e]"
            >
              One-Day Transfers
            </Link>

            <span className="mx-2">/</span>

            <span className="text-[#26364a]">{transfer.title}</span>
          </div>
        </div>
      </Reveal>

      {/* ROUTE INTRO */}
      <Reveal>
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#b18b4e]">
              Private One-Day Transfer
            </p>

            <h1 className="font-serif text-4xl leading-tight text-[#172a43] md:text-5xl">
              {transfer.pickupLocation}

              <span className="my-2 block text-2xl text-[#b18b4e]">
                to
              </span>

              {transfer.dropoffLocation}
            </h1>

            {transfer.shortDescription && (
              <p className="mt-6 max-w-xl text-base leading-8 text-gray-600">
                {transfer.shortDescription}
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-8 border-t border-gray-200 pt-6">

              {transfer.duration && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Journey Time
                  </p>

                  <p className="mt-2 font-serif text-lg text-[#172a43]">
                    {transfer.duration}
                  </p>
                </div>
              )}

              {transfer.distance && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Distance
                  </p>

                  <p className="mt-2 font-serif text-lg text-[#172a43]">
                    {transfer.distance}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Service
                </p>

                <p className="mt-2 font-serif text-lg text-[#172a43]">
                  Private Transfer
                </p>
              </div>

            </div>
          </div>

          {headerImage && (
            <div className="overflow-hidden">
              <img
                src={headerImage}
                alt={transfer.title}
                className="h-[300px] w-full object-cover md:h-[390px]"
              />
            </div>
          )}

        </section>
      </Reveal>

      {/* MAIN CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 lg:grid-cols-[1fr_350px]">

        <div className="min-w-0 space-y-14">

          {/* ROUTE OVERVIEW */}
          {(transfer.routeOverview ||
            transfer.routeDescription ||
            featuredImage) && (
            <Reveal>
              <section>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                  Discover the Journey
                </p>

                <h2 className="font-serif text-3xl text-[#172a43]">
                  Route Overview
                </h2>

                {transfer.routeOverview && (
                  <p className="mt-5 whitespace-pre-line leading-8 text-gray-600">
                    {transfer.routeOverview}
                  </p>
                )}

                {featuredImage && (
                  <img
                    src={featuredImage}
                    alt={`${transfer.title} route`}
                    className="mt-7 max-h-[420px] w-full object-cover"
                  />
                )}

                {transfer.routeDescription && (
                  <p className="mt-6 whitespace-pre-line leading-8 text-gray-600">
                    {transfer.routeDescription}
                  </p>
                )}

                {transfer.routeName && (
                  <div className="mt-6 border-l-2 border-[#c9a96e] bg-[#faf9f6] px-5 py-4">
                    <p className="text-xs uppercase tracking-wider text-gray-400">
                      Route Information
                    </p>

                    <p className="mt-2 text-sm text-[#26364a]">
                      {transfer.routeName}
                    </p>
                  </div>
                )}
              </section>
            </Reveal>
          )}

          {/* SERVICE BENEFITS */}
          {transfer.serviceBenefits?.length > 0 && (
            <Reveal>
              <section>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                  Travel with Confidence
                </p>

                <h2 className="font-serif text-3xl text-[#172a43]">
                  Why Choose Our Transfer
                </h2>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {transfer.serviceBenefits.map(
                    (item: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 border-b border-gray-100 pb-4"
                      >
                        <span className="mt-0.5 text-[#b18b4e]">✓</span>

                        <p className="text-sm leading-6 text-gray-600">
                          {item}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </section>
            </Reveal>
          )}

          {/* VEHICLES */}
          {availableVehicles.length > 0 && (
            <section>
              <Reveal>
                <>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                    Choose Your Vehicle
                  </p>

                  <h2 className="font-serif text-3xl text-[#172a43]">
                    Available Vehicles
                  </h2>
                </>
              </Reveal>

              <div className="mt-7 space-y-5">
                {availableVehicles.map(
                  (vehicle: any, index: number) => {
                    const vehicleImage = vehicle.image
                      ? urlFor(vehicle.image).width(700).url()
                      : null;

                    return (
                      <Reveal
                        key={index}
                        delay={(index % 3) * 0.12}
                      >
                        <div className="grid overflow-hidden border border-gray-200 md:grid-cols-[220px_1fr]">

                          {vehicleImage && (
                            <img
                              src={vehicleImage}
                              alt={vehicle.name}
                              className="h-48 w-full object-cover md:h-full"
                            />
                          )}

                          <div className="flex flex-col justify-center p-6">
                            <h3 className="font-serif text-xl text-[#172a43]">
                              {vehicle.name}
                            </h3>

                            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
                              {vehicle.passengers && (
                                <span>{vehicle.passengers}</span>
                              )}

                              {vehicle.luggage && (
                                <span>{vehicle.luggage}</span>
                              )}
                            </div>

                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                              {vehicle.price != null && (
                                <p className="text-sm text-gray-500">
                                  From{" "}
                                  <span className="font-semibold text-[#172a43]">
                                    LKR{" "}
                                    {vehicle.price.toLocaleString("en-US")}
                                  </span>
                                </p>
                              )}

                              <a
                                href={`https://wa.me/94766310358?text=${encodeURIComponent(
                                  `Hello Sri Lanka Elite Taxi & Tours,\n\nI would like to inquire about the ${vehicle.name} for my transfer.\n\nRoute: ${transfer.pickupLocation} to ${transfer.dropoffLocation}\nVehicle: ${vehicle.name}\nPlease confirm availability and price.\n\nThank you.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-[#c9a96e] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#172a43] transition hover:bg-[#c9a96e]"
                              >
                                Enquire Now
                              </a>
                            </div>
                          </div>
                        </div>
                      </Reveal>
                    );
                  }
                )}
              </div>
            </section>
          )}

          {/* INCLUSIONS / EXCLUSIONS */}
          {(transfer.inclusions?.length > 0 ||
            transfer.exclusions?.length > 0) && (
            <Reveal>
              <section>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                  Service Details
                </p>

                <h2 className="font-serif text-3xl text-[#172a43]">
                  What&apos;s Included
                </h2>

                <div className="mt-7 grid gap-10 sm:grid-cols-2">

                  {transfer.inclusions?.length > 0 && (
                    <div>
                      <h3 className="mb-4 text-sm font-semibold text-[#172a43]">
                        Included
                      </h3>

                      <ul className="space-y-3">
                        {transfer.inclusions.map(
                          (item: string, index: number) => (
                            <li
                              key={index}
                              className="flex gap-3 text-sm leading-6 text-gray-600"
                            >
                              <span className="text-[#b18b4e]">✓</span>
                              {item}
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  {transfer.exclusions?.length > 0 && (
                    <div>
                      <h3 className="mb-4 text-sm font-semibold text-[#172a43]">
                        Not Included
                      </h3>

                      <ul className="space-y-3">
                        {transfer.exclusions.map(
                          (item: string, index: number) => (
                            <li
                              key={index}
                              className="flex gap-3 text-sm leading-6 text-gray-600"
                            >
                              <span className="text-gray-400">–</span>
                              {item}
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                </div>
              </section>
            </Reveal>
          )}

          {/* USEFUL INFORMATION */}
          {transfer.usefulInformation?.length > 0 && (
            <Reveal>
              <section>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                  Before You Travel
                </p>

                <h2 className="font-serif text-3xl text-[#172a43]">
                  Useful Information
                </h2>

                <div className="mt-7 divide-y divide-gray-200">
                  {transfer.usefulInformation.map(
                    (item: any, index: number) => (
                      <div key={index} className="py-5">
                        {item.title && (
                          <h3 className="font-medium text-[#172a43]">
                            {item.title}
                          </h3>
                        )}

                        {item.description && (
                          <p className="mt-2 whitespace-pre-line text-sm leading-7 text-gray-600">
                            {item.description}
                          </p>
                        )}
                      </div>
                    )
                  )}
                </div>
              </section>
            </Reveal>
          )}

          {/* GALLERY */}
          {transfer.gallery?.length > 0 && (
            <section>
              <Reveal>
                <>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                    Moments Along the Way
                  </p>

                  <h2 className="font-serif text-3xl text-[#172a43]">
                    Route Gallery
                  </h2>
                </>
              </Reveal>

              <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3">
                {transfer.gallery.map(
                  (image: any, index: number) => (
                    <Reveal
                      key={index}
                      delay={(index % 3) * 0.1}
                    >
                      <img
                        src={urlFor(image).width(600).url()}
                        alt={`${transfer.title} gallery ${index + 1}`}
                        className="h-44 w-full object-cover md:h-52"
                      />
                    </Reveal>
                  )
                )}
              </div>
            </section>
          )}

          {/* CUSTOM MESSAGE */}
          {transfer.customTransferMessage && (
            <Reveal>
              <div className="border-l-2 border-[#c9a96e] bg-[#faf9f6] px-6 py-6">
                <p className="whitespace-pre-line font-serif text-lg leading-8 text-[#26364a]">
                  {transfer.customTransferMessage}
                </p>
              </div>
            </Reveal>
          )}

          {/* FAQ */}
          {transfer.faqs?.length > 0 && (
            <Reveal>
              <section>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18b4e]">
                  Need to Know
                </p>

                <h2 className="font-serif text-3xl text-[#172a43]">
                  Frequently Asked Questions
                </h2>

                <div className="mt-7 divide-y divide-gray-200">
                  {transfer.faqs.map(
                    (faq: any, index: number) => (
                      <details key={index} className="group py-5">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-[#172a43]">
                          {faq.question}

                          <span className="text-xl font-light text-[#b18b4e] transition-transform duration-300 group-open:rotate-45">
                            +
                          </span>
                        </summary>

                        <p className="mt-4 whitespace-pre-line pr-6 text-sm leading-7 text-gray-600">
                          {faq.answer}
                        </p>
                      </details>
                    )
                  )}
                </div>
              </section>
            </Reveal>
          )}

        </div>

        {/* BOOKING PANEL */}
        <Reveal>
          <TransferBookingPanel
            pickupLocation={transfer.pickupLocation}
            dropoffLocation={transfer.dropoffLocation}
            duration={transfer.duration}
            startingPrice={transfer.startingPrice}
            priceNote={transfer.priceNote}
            vehicles={availableVehicles.map((vehicle: any) => ({
              name: vehicle.name,
              price: vehicle.price,
            }))}
          />
        </Reveal>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#101f35] px-6 py-8 text-center text-sm text-gray-300">
        <p className="font-serif text-lg text-white">
          Sri Lanka{" "}
          <span className="text-[#c9a96e]">Elite</span> Taxi & Tours
        </p>

        <p className="mt-3 text-xs text-gray-400">
          Private Transfers · Tours · Travel Experiences
        </p>
      </footer>

    </main>
  );
}
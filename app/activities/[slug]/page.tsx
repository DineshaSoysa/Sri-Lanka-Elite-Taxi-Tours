
import { getActivityBySlug } from "@/lib/getActivityBySlug";
import { urlFor } from "@/lib/sanityImage";
import { notFound } from "next/navigation";
import Link from "next/link";
import ActivityBooking from "@/app/components/ActivityBooking";
import type { ReactNode } from "react";

const WHATSAPP_NUMBER = "94766310358";

function imageUrl(image: any, width = 1200) {
  if (!image) return "";
  return urlFor(image).width(width).url();
}

function SectionTitle({
  children,
  centered = false,
}: {
  children: ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={`mb-6 ${centered ? "text-center" : ""}`}>
      <h2 className="text-xl font-bold text-[#10243c] md:text-2xl">
        {children}
      </h2>
      <div
        className={`mt-2 h-1 w-12 rounded-full bg-[#d6ad45] ${
          centered ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}

export default async function ActivityDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activity = await getActivityBySlug(slug);

  if (!activity) notFound();

  const heroImage = imageUrl(activity.heroImage);
  const mainImage = imageUrl(activity.mainImage);

  const packages = activity.packages || [];
  const highlights = activity.highlights || [];
  const includes = activity.includes || [];
  const excludes = activity.excludes || [];
  const itinerary = activity.itinerary || [];
  const gallery = activity.gallery || [];
  const information = activity.information || [];
  const relatedActivities = activity.relatedActivities || [];

  const bookingMessage = `Hi, I would like to enquire about ${activity.title}. Please share availability and booking details.`;

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    bookingMessage
  )}`;

  return (
    <main className="bg-white text-[#172337]">

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[340px] items-center bg-cover bg-center md:min-h-[390px]"
        style={{
          backgroundImage: heroImage
            ? `linear-gradient(90deg, rgba(5,20,30,.88), rgba(5,20,30,.48), rgba(5,20,30,.05)), url(${heroImage})`
            : "linear-gradient(90deg, #071b30, #23445b)",
        }}
      >
        <div className="mx-auto w-full max-w-[1200px] px-6 py-14">
          <div className="max-w-[570px] text-white">

            <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-[#e6c15c]">
              Sri Lanka Activities
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              {activity.title}
            </h1>

            {activity.heroSubtitle && (
              <p className="mt-2 text-lg font-semibold text-[#f4d47c]">
                {activity.heroSubtitle}
              </p>
            )}

            <p className="mt-4 max-w-[520px] text-sm leading-6 text-white/90 md:text-base">
              {activity.heroDescription || activity.shortDescription}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {activity.location && (
                <span className="flex items-center gap-2">
                  <span className="text-[#e6c15c]">●</span>
                  {activity.location}
                </span>
              )}

              {activity.heroHighlights?.map((item: any, index: number) => (
                <span key={index} className="flex items-center gap-2">
                  <span className="text-[#e6c15c]">✦</span>
                  {item.label}
                </span>
              ))}
            </div>

            <a
              href="#booking"
              className="mt-7 inline-flex rounded-full bg-[#e5bd52] px-7 py-3 text-sm font-bold text-[#10243c] shadow-lg transition hover:bg-[#f1d477]"
            >
              {activity.heroButtonText || "Book Your Experience"} →
            </a>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-6 py-12 md:grid-cols-2 md:gap-12">

        <div className="overflow-hidden rounded-xl">
          {mainImage ? (
            <img
              src={mainImage}
              alt={activity.title}
              className="h-[250px] w-full object-cover md:h-[300px]"
            />
          ) : (
            <div className="h-[250px] rounded-xl bg-slate-100 md:h-[300px]" />
          )}
        </div>

        <div>
          <SectionTitle>
            {activity.introHeading || `Discover ${activity.title}`}
          </SectionTitle>

          <p className="text-sm leading-7 text-gray-700 md:text-[15px]">
            {activity.description || activity.shortDescription}
          </p>

          {highlights.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {highlights.map((item: any, index: number) => (
                <div key={index} className="flex items-start gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f8edc9] text-xl text-[#a98222]">
                    {item.icon || "✦"}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#10243c]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-600">
                      {item.description}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ACTIVITY PACKAGES */}
      {packages.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 pb-12">

          <SectionTitle centered>
            {activity.packagesHeading || `Our ${activity.title} Packages`}
          </SectionTitle>

          <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {packages.map((item: any, index: number) => {
              const packageImage = imageUrl(item.image, 700);

              return (
                <article
                  key={index}
                  className="flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-[0_4px_18px_rgba(0,0,0,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  {packageImage ? (
                    <img
                      src={packageImage}
                      alt={item.name}
                      className="h-[145px] w-full object-cover"
                    />
                  ) : (
                    <div className="h-[145px] bg-slate-100" />
                  )}

                  <div className="flex flex-1 flex-col p-4">

                    <h3 className="text-base font-bold text-[#10243c]">
                      {item.name}
                    </h3>

                    {(item.startTime || item.endTime) && (
                      <p className="mt-2 text-xs font-medium text-gray-600">
                        ◷ {item.startTime || ""}{" "}
                        {item.endTime ? `– ${item.endTime}` : ""}
                      </p>
                    )}

                    {item.duration && (
                      <p className="mt-1 text-xs text-gray-600">
                        Duration: {item.duration}
                      </p>
                    )}

                    <p className="mt-3 flex-1 text-xs leading-5 text-gray-600">
                      {item.description}
                    </p>

                    {item.features?.length > 0 && (
                      <ul className="mt-3 space-y-1 text-xs text-gray-600">
                        {item.features.map((feature: string, i: number) => (
                          <li key={i}>✓ {feature}</li>
                        ))}
                      </ul>
                    )}

                  </div>

                  <div className="bg-[#10243c] px-4 py-4 text-center text-[#f1cf70]">

                    <p className="text-lg font-bold">
                      {item.price != null
                        ? `${item.currency || "LKR"} ${Number(
                            item.price
                          ).toLocaleString("en-US")}`
                        : "Contact us"}
                    </p>

                    {item.priceDescription && (
                      <p className="mt-1 text-xs text-white">
                        {item.priceDescription}
                      </p>
                    )}

                  </div>
                </article>
              );
            })}

          </div>
        </section>
      )}

      {/* BOOKING SECTION */}
      <section
        id="booking"
        className="mx-auto max-w-[1200px] scroll-mt-24 px-6 pb-12"
      >
        <ActivityBooking
          activityTitle={activity.title}
          packages={packages.map((item: any) => ({
            name: item.name,
            price: item.price,
            currency: item.currency || "LKR",
          }))}
          heading={activity.bookingHeading}
          description={activity.bookingDescription}
          buttonText={activity.bookingButtonText}
          enableDateSelection={activity.enableDateSelection}
          enableGuestSelection={activity.enableGuestSelection}
          enablePickupLocation={activity.enablePickupLocation}
          whatsappNumber={WHATSAPP_NUMBER}
        />
      </section>

      {/* WHAT'S INCLUDED + ITINERARY */}
      {(includes.length > 0 || itinerary.length > 0 || excludes.length > 0) && (
        <section className="mx-auto max-w-[1200px] px-6 pb-12">

          <div className="grid gap-10 md:grid-cols-2 md:gap-12">

            {/* INCLUDED */}
            <div>
              <SectionTitle>
                {activity.includedHeading || "What's Included?"}
              </SectionTitle>

              {includes.length > 0 && (
                <div className="grid grid-cols-2 gap-3">

                  {includes.map((item: any, index: number) => (
                    <div
                      key={index}
                      className="flex min-h-[125px] flex-col items-center justify-center rounded-xl border border-[#eee9d9] bg-[#faf9f3] p-4 text-center transition hover:shadow-md"
                    >

                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#f4e8bf] text-2xl text-[#a98222]">
                        {item.icon || "✦"}
                      </div>

                      <h3 className="text-sm font-bold text-[#10243c]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-5 text-gray-600">
                        {item.description}
                      </p>

                    </div>
                  ))}

                </div>
              )}

              {excludes.length > 0 && (
                <div className="mt-5 rounded-xl border border-gray-100 bg-white p-4">

                  <h3 className="mb-3 text-sm font-bold text-[#10243c]">
                    Not Included
                  </h3>

                  <ul className="space-y-2">
                    {excludes.map((item: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-xs leading-5 text-gray-600"
                      >
                        <span className="text-[#b18b2e]">–</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                </div>
              )}

            </div>

            {/* ITINERARY */}
            {itinerary.length > 0 && (
              <div className="md:border-l md:border-[#e5d7a9] md:pl-10">

                <SectionTitle>
                  {activity.itineraryHeading || "Your Experience Itinerary"}
                </SectionTitle>

                <div className="relative ml-3 space-y-7 border-l-2 border-[#eadba9] pl-7">

                  {itinerary.map((item: any, index: number) => (
                    <div key={index} className="relative">

                      <div className="absolute -left-[37px] top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#d6ad45] bg-white text-[10px] font-bold text-[#a98222]">
                        {index + 1}
                      </div>

                      <h3 className="text-sm font-bold text-[#10243c]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {item.description}
                      </p>

                      {item.image && (
                        <img
                          src={imageUrl(item.image, 500)}
                          alt={item.title}
                          className="mt-3 h-28 w-full rounded-lg object-cover"
                        />
                      )}

                    </div>
                  ))}

                </div>
              </div>
            )}

          </div>
        </section>
      )}

      {/* EXPERIENCE GALLERY */}
      {gallery.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 pb-12">

          <SectionTitle>
            {activity.galleryHeading || "Experience Gallery"}
          </SectionTitle>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">

            {gallery.map((item: any, index: number) => {
              const src = imageUrl(item, 600);
              if (!src) return null;

              return (
                <div
                  key={index}
                  className="group overflow-hidden rounded-xl"
                >
                  <img
                    src={src}
                    alt={`${activity.title} gallery ${index + 1}`}
                    className="h-[145px] w-full object-cover transition duration-500 group-hover:scale-105 md:h-[165px]"
                  />
                </div>
              );
            })}

          </div>
        </section>
      )}

      {/* IMPORTANT INFORMATION */}
      {information.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 pb-12">

          <div className="rounded-xl border border-gray-100 bg-[#f7f7f5] p-5 md:p-6">

            <h2 className="mb-6 text-xl font-bold text-[#10243c]">
              {activity.informationHeading || "Important Information"}
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

              {information.map((item: any, index: number) => (
                <div
                  key={index}
                  className="flex items-start gap-3 lg:border-r lg:border-[#ddd5bd] lg:pr-5 last:border-0"
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3e8c3] text-xl text-[#a98222]">
                    {item.icon || "ⓘ"}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#10243c]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-gray-600">
                      {item.description}
                    </p>
                  </div>

                </div>
              ))}

            </div>
          </div>
        </section>
      )}

      {/* EXPLORE MORE ACTIVITIES */}
      {relatedActivities.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 pb-14">

          <SectionTitle>
            Explore More Activities
          </SectionTitle>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {relatedActivities.map((item: any) => {
              const src = imageUrl(item.heroImage, 600);

              if (!item.slug?.current) return null;

              return (
                <Link
                  key={item._id}
                  href={`/activities/${item.slug.current}`}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >

                  {src ? (
                    <img
                      src={src}
                      alt={item.title}
                      className="h-[145px] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-[145px] bg-slate-100" />
                  )}

                  <div className="p-4">

                    <h3 className="text-sm font-bold text-[#10243c]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {item.location || "Sri Lanka"}
                    </p>

                    {item.shortDescription && (
                      <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-600">
                        {item.shortDescription}
                      </p>
                    )}

                    <span className="mt-3 inline-block text-xs font-bold text-[#a98222]">
                      Explore Activity →
                    </span>

                  </div>
                </Link>
              );
            })}

          </div>
        </section>
      )}

      {/* FINAL BOOKING STRIP */}
      <section className="border-y border-[#eee5ce] bg-[#f7f4eb]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-5 px-6 py-8 text-center md:flex-row md:text-left">

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#a98222]">
              Plan Your Next Adventure
            </p>

            <h2 className="text-2xl font-bold text-[#10243c]">
              Ready to explore {activity.location || activity.title}?
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Let us arrange an unforgettable experience in Sri Lanka.
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#e5bd52] px-7 py-3.5 text-sm font-bold text-[#10243c] transition hover:bg-[#d6ad45]"
          >
            Book Your Experience
            <span>→</span>
          </a>

        </div>
      </section>

    </main>
  );
}

import { getTourBySlug } from "@/lib/getTourBySlug";
import { urlFor } from "@/lib/sanityImage";
import Image from "next/image";

export default async function TourDetails({ params }: any) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);

  if (!tour) return <div className="p-10">Tour not found</div>;

  const message = `Hi, I want to book ${tour.title}
Duration: ${tour.duration} days`;

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-[#0b1e3a] mb-6">
        {tour.title}
      </h1>

      {/* MAIN IMAGE (FIXED ✅) */}
      {tour.mainImage && (
        <div className="mb-10">
          <Image
            src={urlFor(tour.mainImage).url()}
            alt={tour.title}
            width={1200}
            height={800}
            priority
            className="w-full h-auto rounded-2xl"
          />
        </div>
      )}

      {/* MAIN GRID */}
      <div className="grid md:grid-cols-3 gap-10">

        {/* LEFT CONTENT */}
        <div className="md:col-span-2">

          {/* INFO */}
          <div className="flex gap-6 mb-6 text-gray-700">
            <span>📍 {tour.location}</span>
            <span>📅 {tour.duration} days</span>
            <span className="font-semibold text-[#0b1e3a]">
              💰 ${tour.price}
            </span>
          </div>

          {/* DESCRIPTION */}
          <p className="text-gray-600 mb-10 leading-relaxed text-lg">
            {tour.description}
          </p>

          {/* ACTIVITIES */}
          {tour.activities && (
            <div className="mb-12">
              <h2 className="text-xl font-semibold mb-4">
                Things You Can Do
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                {tour.activities.map((item: string) => (
                  <div key={item} className="bg-gray-100 p-4 rounded-xl">
                    ✔ {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ITINERARY */}
          {tour.itinerary && (
            <div className="mb-12">
              <h2 className="text-xl font-semibold mb-4">Itinerary</h2>

              <div className="space-y-4">
                {tour.itinerary.map((item: string, i: number) => (
                  <div key={i} className="bg-gray-100 p-4 rounded-xl">
                    <strong>Day {i + 1}</strong> — {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GALLERY (FIXED ✅) */}
          {tour.gallery && (
            <div className="grid md:grid-cols-3 gap-4 mb-10">
              {tour.gallery.map((img: any, i: number) => (
                <Image
                  key={i}
                  src={urlFor(img).url()}
                  alt="tour"
                  width={400}
                  height={300}
                  className="w-full h-auto rounded-xl"
                />
              ))}
            </div>
          )}

        </div>

        {/* RIGHT SIDE (STICKY BOOKING CARD) */}
        <div className="md:col-span-1">

          <div className="sticky top-24 bg-white shadow-lg rounded-2xl p-6 border">

            <h3 className="text-xl font-semibold mb-4">
              Book This Tour
            </h3>

            <div className="mb-4 text-gray-700">
              <p>📍 {tour.location}</p>
              <p>📅 {tour.duration} days</p>
            </div>

            <div className="text-2xl font-bold text-[#0b1e3a] mb-6">
              ${tour.price}
            </div>

            <a
              href={`https://wa.me/94766940563?text=${encodeURIComponent(message)}`}
              className="w-full block text-center bg-green-500 text-white py-3 rounded-xl font-semibold"
            >
              Book via WhatsApp
            </a>

            <p className="text-sm text-gray-500 mt-3">
              ✔ Instant response  
              ✔ No hidden charges  
              ✔ Flexible plan  
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}
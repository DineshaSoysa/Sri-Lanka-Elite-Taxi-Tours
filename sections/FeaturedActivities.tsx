
import Link from "next/link";

type Activity = {
  _id: string;
  title: string;
  slug: string;
  category?: string;
  location?: string;
  shortDescription?: string;
  imageUrl?: string;
  package?: {
    duration?: string;
    price?: number;
    currency?: string;
  } | null;
};

export default function FeaturedActivities({
  activities = [],
}: {
  activities: Activity[];
}) {
  if (!activities.length) return null;

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">

        <div className="mb-8 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b38a32]">
            Experience Adventure
          </p>

          <h2 className="mt-1 font-serif text-2xl font-bold text-[#0b1e3a] md:text-3xl">
            Featured Activities
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Discover experiences that bring you closer to Sri Lanka's
            nature, culture and adventure.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((item) => (
            <article
              key={item._id}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Link href={`/activities/${item.slug}`}>
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  )}

                  <span className="absolute bottom-3 left-3 rounded-full bg-[#fff8e8] px-3 py-1 text-xs font-semibold text-[#0b1e3a]">
                    {item.category || "Activity"}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-bold text-[#0b1e3a]">
                    {item.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-relaxed text-slate-500">
                    {item.shortDescription}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {item.package?.duration || "Flexible experience"}
                    </span>

                    <span>{item.location || "Sri Lanka"}</span>
                  </div>

                  {item.package?.price != null && (
                    <p className="mt-3 font-semibold text-[#0b1e3a]">
                      From {item.package.currency || "USD"}{" "}
                      {item.package.price.toLocaleString()}
                    </p>
                  )}

                  <div className="mt-4 rounded-lg bg-[#e9cc82] py-2.5 text-center text-xs font-bold text-[#0b1e3a]">
                    View Details →
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-7 text-center">
          <Link
            href="/activities"
            className="inline-flex rounded-full border border-[#c9a24a] px-7 py-2.5 text-xs font-semibold text-[#0b1e3a] transition hover:bg-[#c9a24a]"
          >
            More Activities →
          </Link>
        </div>

      </div>
    </section>
  );
}


"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type Activity = {
  _id: string;
  title: string;
  slug: { current: string };
  category?: string;
  location?: string;
  shortDescription?: string;
  imageUrl?: string;
  featured?: boolean;
  heroHighlights?: { label?: string }[];
  packages?: {
    name?: string;
    duration?: string | number;
    price?: number;
    currency?: string;
  }[];
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

function getStartingPrice(activity: Activity) {
  const prices = (activity.packages || [])
    .map((item) => item.price)
    .filter(
      (price): price is number =>
        typeof price === "number" && price > 0
    );

  return prices.length ? Math.min(...prices) : null;
}

function getCurrency(activity: Activity) {
  const cheapest = [...(activity.packages || [])]
    .filter(
      (item) =>
        typeof item.price === "number" && item.price > 0
    )
    .sort((a, b) => (a.price || 0) - (b.price || 0))[0];

  return cheapest?.currency || "LKR";
}

function getDuration(activity: Activity) {
  const durations = (activity.packages || [])
    .map((item) => item.duration)
    .filter(
      (duration) =>
        duration !== undefined &&
        duration !== null &&
        duration !== ""
    );

  if (!durations.length) return null;

  const first = String(durations[0]);

  return durations.every((item) => String(item) === first)
    ? first
    : "Multiple options";
}

export default function ActivitiesListing({
  activities = [],
}: {
  activities: Activity[];
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const reduceMotion = useReducedMotion();

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        activities
          .map((activity) => activity.category?.trim())
          .filter((category): category is string => Boolean(category))
      )
    );

    return ["All", ...unique];
  }, [activities]);

  const featuredActivity =
    activities.find((activity) => activity.featured) || activities[0];

  const filteredActivities = useMemo(() => {
    const term = search.trim().toLowerCase();

    return activities.filter((activity) => {
      const matchesCategory =
        selectedCategory === "All" ||
        (activity.category || "").trim().toLowerCase() ===
          selectedCategory.trim().toLowerCase();

      const matchesSearch =
        !term ||
        activity.title.toLowerCase().includes(term) ||
        (activity.location || "").toLowerCase().includes(term) ||
        (activity.shortDescription || "").toLowerCase().includes(term) ||
        (activity.category || "").toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [activities, search, selectedCategory]);

  const animationProps = reduceMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: false, amount: 0.15 },
        variants: reveal,
      };

  return (
    <main className="activities-premium overflow-hidden bg-[#fbfaf7] text-[#243449]">

      {/* HERO */}
      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#172b40] md:min-h-[650px]">
        {featuredActivity?.imageUrl && (
          <motion.div
            initial={reduceMotion ? false : { scale: 1.12 }}
            animate={
              reduceMotion
                ? undefined
                : { scale: [1.12, 1.04, 1.12] }
            }
            transition={{
              duration: 24,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="absolute inset-0"
          >
            <img
              src={featuredActivity.imageUrl}
              alt={featuredActivity.title}
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#101f30]/90 via-[#101f30]/65 to-[#101f30]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101f30]/65 via-transparent to-[#101f30]/10" />

        <div className="relative mx-auto flex min-h-[570px] w-full max-w-[1240px] items-center px-6 py-20 md:min-h-[650px]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-[690px] text-white"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#e2c17b] md:text-xs">
              Sri Lanka · Discover Something Extraordinary
            </p>

            <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.08] md:text-6xl lg:text-[76px]">
              Find Your
              <br />
              <span className="italic text-[#e2c17b]">
                Own Adventure
              </span>
            </h1>

            <p className="mt-6 max-w-[530px] text-sm leading-7 text-white/85 md:text-base md:leading-8">
              From unforgettable wildlife encounters to beautiful
              ocean escapes and cultural discoveries, explore the
              experiences that make Sri Lanka extraordinary.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#all-activities"
                className="group inline-flex items-center gap-4 bg-[#d1b16c] px-7 py-4 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#172b40] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Explore Experiences
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </a>

              <span className="text-[10px] uppercase tracking-[2px] text-white/70">
                Wildlife · Ocean · Culture · Nature
              </span>
            </div>
          </motion.div>

          <div className="absolute bottom-7 right-6 hidden items-center gap-4 text-white/70 md:flex">
            <span className="h-px w-12 bg-[#d1b16c]" />
            <span className="text-[9px] uppercase tracking-[3px]">
              Explore the island
            </span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-b border-[#eae6de] bg-white">
        <motion.div
          variants={stagger}
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: false, amount: 0.3 }}
          className="mx-auto grid max-w-[1240px] gap-8 px-6 py-10 md:grid-cols-3 md:gap-12"
        >
          {[
            {
              number: "01",
              title: "Discover",
              description: "Explore remarkable places and experiences.",
            },
            {
              number: "02",
              title: "Experience",
              description: "Enjoy memorable moments at your own pace.",
            },
            {
              number: "03",
              title: "Remember",
              description: "Take home stories worth sharing.",
            },
          ].map((item) => (
            <motion.div
              key={item.number}
              variants={reveal}
              className="flex items-center gap-5"
            >
              <span className="font-serif text-4xl text-[#b99b60]">
                {item.number}
              </span>
              <div>
                <h2 className="font-serif text-xl text-[#172b40]">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-5 text-[#7d8791]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FEATURED EXPERIENCE */}
      {featuredActivity && (
        <section className="mx-auto max-w-[1240px] px-6 pb-10 pt-20">
          <motion.div {...animationProps} className="mb-8">
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#a98242]">
              Handpicked for You
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#172b40] md:text-4xl">
              Featured Experience
            </h2>
          </motion.div>

          <motion.div {...animationProps}>
            <Link
              href={`/activities/${featuredActivity.slug.current}`}
              className="group grid overflow-hidden border border-[#e9e4da] bg-white md:grid-cols-[1.15fr_.85fr]"
            >
              <div className="relative min-h-[280px] overflow-hidden md:min-h-[420px]">
                {featuredActivity.imageUrl && (
                  <motion.img
                    src={featuredActivity.imageUrl}
                    alt={featuredActivity.title}
                    whileHover={reduceMotion ? undefined : { scale: 1.07 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}

                <div className="absolute left-5 top-5 bg-white px-4 py-2 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#172b40]">
                  Featured Experience
                </div>
              </div>

              <div className="flex flex-col justify-center p-7 md:p-12 lg:p-14">
                <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#a98242]">
                  {featuredActivity.category || "Sri Lanka Experience"}
                </p>

                <h3 className="mt-4 font-serif text-3xl leading-tight text-[#172b40] md:text-4xl">
                  {featuredActivity.title}
                </h3>

                <p className="mt-3 text-xs uppercase tracking-wider text-[#8a929a]">
                  {featuredActivity.location || "Sri Lanka"}
                </p>

                <p className="mt-6 text-sm leading-7 text-[#687583]">
                  {featuredActivity.shortDescription ||
                    "Discover an unforgettable experience in Sri Lanka."}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featuredActivity.heroHighlights?.slice(0, 3).map(
                    (item, index) =>
                      item.label ? (
                        <span
                          key={index}
                          className="border border-[#e9e4da] px-3 py-2 text-[10px] text-[#687583]"
                        >
                          {item.label}
                        </span>
                      ) : null
                  )}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#e9e4da] pt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#a98242]">
                    Discover Experience
                  </span>
                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </section>
      )}

      {/* ALL ACTIVITIES */}
      <section
        id="all-activities"
        className="mx-auto max-w-[1240px] scroll-mt-24 px-6 pb-20 pt-16"
      >
        <motion.div
          {...animationProps}
          className="flex flex-col justify-between gap-5 border-b border-[#e7e1d6] pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#a98242]">
              Find Your Next Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#172b40] md:text-4xl">
              Explore All Activities
            </h2>
            <p className="mt-3 max-w-[520px] text-sm leading-7 text-[#78828d]">
              Discover experiences across the island, from exciting
              adventures to peaceful escapes.
            </p>
          </div>

          <p className="text-xs text-[#8a929a]">
            {filteredActivities.length}{" "}
            {filteredActivities.length === 1 ? "experience" : "experiences"}
          </p>
        </motion.div>

        {/* FILTERS */}
        <motion.div
          {...animationProps}
          className="flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-3 text-[10px] font-semibold uppercase tracking-[1.3px] transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-[#172b40] text-white shadow-md"
                    : "border border-[#e5e0d6] bg-white text-[#697583] hover:border-[#b99b60]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search activities or locations..."
            className="w-full border border-[#e5e0d6] bg-white px-5 py-3.5 text-xs outline-none transition focus:border-[#b99b60] lg:max-w-[320px]"
          />
        </motion.div>

        {/* ACTIVITY CARDS */}
        {filteredActivities.length > 0 ? (
          <div
            key={`${selectedCategory}-${search}`}
            className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredActivities.map((activity) => {
              const price = getStartingPrice(activity);
              const currency = getCurrency(activity);
              const duration = getDuration(activity);

              return (
                <motion.div
                  key={activity._id}
                  variants={reveal}
                  className="h-full"
                >
                  <Link
                    href={`/activities/${activity.slug.current}`}
                    className="group block h-full bg-white"
                  >
                    <div className="relative overflow-hidden bg-[#ede9e0]">
                      {activity.imageUrl ? (
                        <motion.img
                          src={activity.imageUrl}
                          alt={activity.title}
                          whileHover={
                            reduceMotion ? undefined : { scale: 1.09 }
                          }
                          transition={{ duration: 0.8 }}
                          className="h-[250px] w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-[250px] items-center justify-center text-xs text-[#8a929a]">
                          Image coming soon
                        </div>
                      )}

                      {activity.category && (
                        <span className="absolute bottom-4 left-4 bg-[#172b40]/90 px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-white">
                          {activity.category}
                        </span>
                      )}

                      {activity.featured && (
                        <span className="absolute right-4 top-4 bg-[#d1b16c] px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-[#172b40]">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="border-b border-[#e9e4da] px-1 pb-5 pt-5 transition-colors duration-300 group-hover:border-[#b99b60]">
                      <p className="text-[10px] uppercase tracking-[1.5px] text-[#9299a0]">
                        {activity.location || "Sri Lanka"}
                      </p>

                      <h3 className="mt-3 font-serif text-2xl leading-tight text-[#172b40] transition-colors group-hover:text-[#a98242]">
                        {activity.title}
                      </h3>

                      <p className="mt-3 line-clamp-3 min-h-[66px] text-xs leading-[22px] text-[#78828d]">
                        {activity.shortDescription ||
                          "Discover this unforgettable experience in Sri Lanka."}
                      </p>

                      <div className="mt-5 grid grid-cols-2 border-y border-[#eeeae2] py-4">
                        <div>
                          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#9aa1a8]">
                            Duration
                          </p>
                          <p className="mt-2 text-xs font-medium text-[#34465a]">
                            {duration || "Flexible"}
                          </p>
                        </div>

                        <div className="border-l border-[#eeeae2] pl-4">
                          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#9aa1a8]">
                            Starting From
                          </p>
                          <p className="mt-2 text-xs font-semibold text-[#a98242]">
                            {price !== null
                              ? `${currency} ${price.toLocaleString("en-US")}`
                              : "Contact us"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#a98242]">
                          Discover Experience
                        </span>
                        <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                          →
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="border border-[#e5e0d6] bg-white px-6 py-16 text-center">
            <h3 className="font-serif text-2xl text-[#172b40]">
              No experiences found
            </h3>
            <p className="mt-3 text-sm text-[#78828d]">
              Try another search or select a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-6 bg-[#172b40] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#a98242]"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* CUSTOM TRIP CTA - LIGHT DESIGN */}
      <section className="relative overflow-hidden border-t border-[#e9e3d8] bg-[#f3f0e9]">

        {/* Subtle decorative detail */}
        <div className="pointer-events-none absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full border border-[#d9cfbc]/60" />
        <div className="pointer-events-none absolute -right-5 -top-16 h-[300px] w-[300px] rounded-full border border-[#d9cfbc]/60" />

        <div className="relative mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:py-20">

          <motion.div
            {...animationProps}
            className="max-w-[720px]"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#a98242]">
              Your Journey, Your Way
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#172b40] md:text-4xl lg:text-[42px]">
              Create Your Own Sri Lankan Experience
            </h2>

            <p className="mt-5 max-w-[620px] text-sm leading-7 text-[#687583]">
              Have something special in mind? Tell us what you'd love
              to explore. We'll help you create a personalised journey
              with private transport and experiences suited to you.
            </p>
          </motion.div>

          <motion.a
            initial={reduceMotion ? false : { opacity: 0, x: 25 }}
            whileInView={
              reduceMotion ? undefined : { opacity: 1, x: 0 }
            }
            viewport={{ once: false, amount: 0.3 }}
            href="https://wa.me/94766310358?text=Hi%2C%20I%20would%20like%20to%20plan%20a%20custom%20Sri%20Lanka%20experience."
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-5 bg-[#d1b16c] px-8 py-5 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#172b40] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#172b40] hover:text-white hover:shadow-lg"
          >
            Plan Your Custom Trip
            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </motion.a>
        </div>
      </section>

    </main>
  );
}

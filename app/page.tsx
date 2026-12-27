
import Hero from "@/sections/Hero";
import Booking from "@/sections/Booking";
import Features from "@/sections/Features";
import Tours from "@/sections/Tours";
import FeaturedActivities from "@/sections/FeaturedActivities";
import Fleet from "@/sections/Fleet";
import Destinations from "@/sections/Destinations";
import Reviews from "@/sections/Reviews";
import CTASection from "@/sections/CTAsection";

import { getOneDayTransfers } from "@/lib/getOneDayTransfers";
import { getActivities } from "@/lib/getActivities";
import { getDestinations } from "@/lib/getDestinations";
import { urlFor } from "@/lib/sanityImage";

export const revalidate = 60;

export default async function Home() {
  const [transferData, activityData, destinationData] =
    await Promise.all([
      getOneDayTransfers(),
      getActivities(),
      getDestinations(),
    ]);

  // Prepare transfer cards
  const transfers = (transferData || []).map((item: any) => ({
    ...item,
    imageUrl: item.headerImage
      ? urlFor(item.headerImage).width(1000).height(650).fit("crop").url()
      : item.featuredImage
        ? urlFor(item.featuredImage).width(1000).height(650).fit("crop").url()
        : "",
  }));

  // Prepare featured activity cards
  const activities = (activityData || [])
    .filter((item: any) => item.featured)
    .slice(0, 6)
    .map((item: any) => ({
      _id: item._id,
      title: item.title,
      slug: item.slug?.current || item.slug,
      category: item.category,
      location: item.location,
      shortDescription: item.shortDescription,
      imageUrl: item.heroImage
        ? urlFor(item.heroImage).width(900).height(650).fit("crop").url()
        : "",
      package: item.packages?.[0] || null,
    }));

  // Prepare destination cards
  const destinations = (destinationData || []).map((item: any) => ({
    _id: item._id,
    title: item.title,
    slug: item.slug,
    region: item.region,
    shortDescription: item.shortDescription,
    imageUrl: item.heroImage
      ? urlFor(item.heroImage).width(1000).height(700).fit("crop").url()
      : "",
  }));

  return (
    <main className="bg-white">
      <Hero />

      <Booking />

      <Tours
        transfers={transfers}
        mode="slider"
        limit={6}
      />

      <Features />

      <FeaturedActivities activities={activities} />

      <Fleet />

      <Destinations destinations={destinations} />

      <Reviews />

      <CTASection />
    </main>
  );
}

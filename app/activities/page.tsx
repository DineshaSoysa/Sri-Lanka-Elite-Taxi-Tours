
import { getActivities } from "@/lib/getActivities";
import { urlFor } from "@/lib/sanityImage";
import ActivitiesListing from "@/sections/ActivitiesListing";

export default async function ActivitiesPage() {
  const data = await getActivities();

  const activities = (data || []).map((activity: any) => ({
    _id: activity._id,
    title: activity.title,
    slug: activity.slug,
    category: activity.category,
    location: activity.location,
    shortDescription: activity.shortDescription,
    featured: activity.featured,
    heroHighlights: activity.heroHighlights || [],
    packages: activity.packages || [],
    imageUrl: activity.heroImage
      ? urlFor(activity.heroImage).width(1400).url()
      : "",
  }));

  return <ActivitiesListing activities={activities} />;
}


import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !token) {
  throw new Error(
    "Missing Sanity configuration. Check projectId, dataset and SANITY_API_TOKEN."
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token,
});

const activities = [
  {
    _id: "activity-sigiriya-rock-fortress-tour",
    _type: "activity",
    title: "Sigiriya Rock Fortress Tour",
    slug: { _type: "slug", current: "sigiriya-rock-fortress-tour" },
    category: "Adventure",
    location: "Sigiriya",
    shortDescription:
      "Explore the iconic Lion Rock fortress, ancient frescoes, landscaped water gardens and spectacular views across Sri Lanka's Cultural Triangle.",
    featured: true,
    displayOrder: 1,
    published: false,
    heroSubtitle: "Discover the Ancient Kingdom in the Sky",
    heroDescription:
      "Step into Sri Lanka's fascinating history with a visit to the legendary Sigiriya Rock Fortress, a UNESCO World Heritage Site.",
    heroHighlights: [
      { _key: "h1", icon: "🏛️", label: "UNESCO World Heritage Site" },
      { _key: "h2", icon: "⏱️", label: "3–4 hours" },
      { _key: "h3", icon: "📍", label: "Sigiriya" },
    ],
    heroButtonText: "Book Your Experience",
    introHeading: "Explore the Legendary Lion Rock",
    description:
      "Sigiriya is one of Sri Lanka's most remarkable historical attractions. Built during the reign of King Kashyapa, this ancient rock fortress is famous for its remarkable architecture, landscaped gardens, water features and centuries-old frescoes. Visitors can climb towards the summit and enjoy panoramic views over the surrounding countryside.",
    highlights: [
      {
        _key: "a1",
        icon: "🏰",
        title: "Ancient Rock Fortress",
        description: "Discover the remains of the royal palace built on the summit.",
      },
      {
        _key: "a2",
        icon: "🎨",
        title: "Ancient Frescoes",
        description: "See the famous paintings preserved on the rock face.",
      },
      {
        _key: "a3",
        icon: "🌿",
        title: "Water Gardens",
        description: "Explore the historic gardens and water features.",
      },
    ],
    packages: [
      {
        _key: "p1",
        name: "Standard Sigiriya Visit",
        description: "A guided visit to the Sigiriya Rock Fortress and surrounding gardens.",
        duration: "3–4 hours",
        startTime: "Early morning",
        endTime: "Late morning",
        currency: "USD",
        priceDescription: "Price to be confirmed",
        features: [
          "Visit Sigiriya Rock Fortress",
          "Explore the landscaped gardens",
          "Discover the history of the ancient kingdom",
        ],
      },
    ],
    bookingHeading: "Plan Your Sigiriya Experience",
    bookingDescription: "Choose your preferred date and let us help arrange your visit.",
    enableDateSelection: true,
    enableGuestSelection: true,
    enablePickupLocation: true,
    bookingButtonText: "Check Availability & Book",
    includedHeading: "What's Included in Your Experience",
    includes: [
      {
        _key: "i1",
        icon: "🚗",
        title: "Transport Arrangement",
        description: "Private transport can be arranged on request.",
      },
      {
        _key: "i2",
        icon: "🗺️",
        title: "Visit Planning",
        description: "Assistance with planning your Sigiriya visit.",
      },
    ],
    excludes: [
      "Entrance tickets",
      "Personal expenses",
      "Meals and refreshments",
      "Optional guide services unless confirmed",
    ],
    itineraryHeading: "Your Experience Itinerary",
    itinerary: [
      {
        _key: "s1",
        title: "Arrival at Sigiriya",
        description: "Arrive at the Sigiriya entrance and prepare for your visit.",
      },
      {
        _key: "s2",
        title: "Explore the Water Gardens",
        description: "Discover the landscaped gardens and historic water features.",
      },
      {
        _key: "s3",
        title: "Climb the Rock Fortress",
        description: "Follow the route towards the summit, discovering historic sites along the way.",
      },
      {
        _key: "s4",
        title: "Enjoy the Panoramic Views",
        description: "Take in the surrounding countryside from the summit, subject to access and weather conditions.",
      },
    ],
    galleryHeading: "Sigiriya Experience Gallery",
    informationHeading: "Important Information",
    information: [
      {
        _key: "info1",
        icon: "👟",
        title: "What to Wear",
        description: "Wear comfortable walking shoes and lightweight clothing.",
      },
      {
        _key: "info2",
        icon: "💧",
        title: "Stay Hydrated",
        description: "Carry drinking water, especially on warm days.",
      },
      {
        _key: "info3",
        icon: "🌅",
        title: "Recommended Time",
        description: "Early morning or late afternoon is generally more comfortable.",
      },
    ],
    relatedActivities: [],
    seoTitle: "Sigiriya Rock Fortress Tour | Sri Lanka",
    seoDescription:
      "Explore Sigiriya Rock Fortress, its ancient gardens, frescoes and spectacular views with Sri Lanka Elite Taxi & Tours.",
  },

  {
    _id: "activity-hot-air-balloon-ride",
    _type: "activity",
    title: "Hot Air Balloon Ride",
    slug: { _type: "slug", current: "hot-air-balloon-ride" },
    category: "Adventure",
    location: "Sigiriya / Dambulla",
    shortDescription:
      "Experience a memorable sunrise balloon flight over Sri Lanka's beautiful countryside and the landscapes of the Cultural Triangle.",
    featured: true,
    displayOrder: 2,
    published: false,
    heroSubtitle: "See Sri Lanka from a Different Perspective",
    heroDescription:
      "Float above forests, lakes and rural landscapes during a memorable hot air balloon experience in Sri Lanka's Cultural Triangle.",
    heroHighlights: [
      { _key: "h1", icon: "🎈", label: "Hot Air Balloon Experience" },
      { _key: "h2", icon: "🌅", label: "Sunrise Flight" },
      { _key: "h3", icon: "📍", label: "Sigiriya Region" },
    ],
    heroButtonText: "Book Your Experience",
    introHeading: "A Sunrise Adventure Above the Countryside",
    description:
      "Enjoy a unique aerial view of Sri Lanka's Cultural Triangle. A hot air balloon ride offers a peaceful perspective of forests, lakes, villages and distant landmarks. Flights are generally operated early in the morning and depend on suitable weather conditions.",
    highlights: [
      {
        _key: "a1",
        icon: "🌄",
        title: "Sunrise Views",
        description: "Watch the countryside come alive in the early morning light.",
      },
      {
        _key: "a2",
        icon: "🎈",
        title: "Balloon Flight",
        description: "Enjoy a memorable experience high above the landscape.",
      },
      {
        _key: "a3",
        icon: "📸",
        title: "Scenic Photography",
        description: "Capture beautiful aerial views of the surrounding countryside.",
      },
    ],
    packages: [
      {
        _key: "p1",
        name: "Sunrise Balloon Flight",
        description: "A scheduled early-morning balloon experience, subject to operator availability and weather.",
        duration: "Approximately 1 hour flight",
        startTime: "Early morning",
        endTime: "After landing",
        currency: "USD",
        priceDescription: "Price to be confirmed with operator",
        features: [
          "Early-morning balloon flight",
          "Aerial countryside views",
          "Pre-flight safety briefing by the operator",
        ],
      },
    ],
    bookingHeading: "Reserve Your Balloon Experience",
    bookingDescription: "Flight availability depends on weather and operator confirmation.",
    enableDateSelection: true,
    enableGuestSelection: true,
    enablePickupLocation: true,
    bookingButtonText: "Check Availability & Book",
    includedHeading: "What's Included in Your Experience",
    includes: [
      {
        _key: "i1",
        icon: "🎈",
        title: "Balloon Flight",
        description: "The flight as confirmed by the balloon operator.",
      },
      {
        _key: "i2",
        icon: "🦺",
        title: "Safety Briefing",
        description: "Pre-flight instructions from the operator.",
      },
    ],
    excludes: [
      "Transport unless separately arranged",
      "Personal expenses",
      "Optional extras not confirmed by the operator",
    ],
    itineraryHeading: "Your Balloon Experience",
    itinerary: [
      {
        _key: "s1",
        title: "Early Morning Arrival",
        description: "Arrive at the confirmed balloon launch location.",
      },
      {
        _key: "s2",
        title: "Safety Briefing",
        description: "Receive instructions from the balloon crew.",
      },
      {
        _key: "s3",
        title: "Balloon Flight",
        description: "Enjoy the flight and views, subject to weather conditions.",
      },
      {
        _key: "s4",
        title: "Landing",
        description: "Complete the experience at the landing location confirmed by the operator.",
      },
    ],
    galleryHeading: "Balloon Experience Gallery",
    informationHeading: "Important Information",
    information: [
      {
        _key: "info1",
        icon: "🌤️",
        title: "Weather Conditions",
        description: "Flights depend on suitable weather and may be postponed or cancelled.",
      },
      {
        _key: "info2",
        icon: "⏰",
        title: "Early Start",
        description: "Be prepared for an early-morning departure.",
      },
      {
        _key: "info3",
        icon: "📋",
        title: "Operator Confirmation",
        description: "Confirm flight availability, age restrictions and safety requirements before booking.",
      },
    ],
    relatedActivities: [],
    seoTitle: "Hot Air Balloon Ride in Sri Lanka | Sri Lanka Elite",
    seoDescription:
      "Discover sunrise hot air balloon experiences around Sigiriya and Sri Lanka's Cultural Triangle.",
  },

  {
    _id: "activity-minneriya-elephant-safari",
    _type: "activity",
    title: "Minneriya Elephant Safari",
    slug: { _type: "slug", current: "minneriya-elephant-safari" },
    category: "Wildlife Safari",
    location: "Minneriya National Park",
    shortDescription:
      "Explore Minneriya National Park on a wildlife jeep safari and look for wild elephants, birds and other animals in their natural habitat.",
    featured: true,
    displayOrder: 3,
    published: false,
    heroSubtitle: "Discover Sri Lanka's Wild Side",
    heroDescription:
      "Experience the natural beauty of Minneriya National Park and discover its famous wild elephant gatherings on a guided jeep safari.",
    heroHighlights: [
      { _key: "h1", icon: "🐘", label: "Wild Elephant Sightings" },
      { _key: "h2", icon: "🚙", label: "4x4 Jeep Safari" },
      { _key: "h3", icon: "📍", label: "Minneriya" },
    ],
    heroButtonText: "Book Your Safari",
    introHeading: "An Unforgettable Wildlife Experience",
    description:
      "Minneriya National Park is well known for its elephant population and seasonal gatherings around the reservoir. A jeep safari offers opportunities to observe elephants, birds and other wildlife in their natural environment. Wildlife sightings cannot be guaranteed.",
    highlights: [
      {
        _key: "a1",
        icon: "🐘",
        title: "Wild Elephants",
        description: "Look for elephants moving through the park and gathering near water.",
      },
      {
        _key: "a2",
        icon: "🚙",
        title: "Jeep Safari",
        description: "Explore the park with an authorised safari jeep and driver.",
      },
      {
        _key: "a3",
        icon: "🦅",
        title: "Birdlife",
        description: "Look out for birds and other wildlife across the park.",
      },
    ],
    packages: [
      {
        _key: "p1",
        name: "Afternoon Jeep Safari",
        description: "A safari experience in Minneriya National Park, subject to park access and availability.",
        duration: "3–4 hours",
        startTime: "Afternoon",
        endTime: "Evening",
        currency: "USD",
        priceDescription: "Price to be confirmed",
        features: [
          "Safari jeep arrangement",
          "Park exploration",
          "Wildlife viewing opportunities",
        ],
      },
    ],
    bookingHeading: "Book Your Minneriya Safari",
    bookingDescription: "Safari arrangements are subject to park rules and operator availability.",
    enableDateSelection: true,
    enableGuestSelection: true,
    enablePickupLocation: true,
    bookingButtonText: "Check Availability & Book",
    includedHeading: "What's Included in Your Experience",
    includes: [
      {
        _key: "i1",
        icon: "🚙",
        title: "Safari Jeep",
        description: "Jeep arrangement according to the confirmed package.",
      },
      {
        _key: "i2",
        icon: "🧭",
        title: "Safari Driver",
        description: "A safari driver familiar with the park routes.",
      },
    ],
    excludes: [
      "Park entrance fees unless confirmed",
      "Meals and refreshments",
      "Personal expenses",
      "Private transport to the park unless arranged",
    ],
    itineraryHeading: "Your Safari Itinerary",
    itinerary: [
      {
        _key: "s1",
        title: "Arrive at the Park",
        description: "Meet the safari operator at the confirmed location.",
      },
      {
        _key: "s2",
        title: "Enter Minneriya National Park",
        description: "Proceed through the park entrance after required formalities.",
      },
      {
        _key: "s3",
        title: "Wildlife Safari",
        description: "Explore the park and look for elephants and other wildlife.",
      },
      {
        _key: "s4",
        title: "Return from Safari",
        description: "Complete the safari and return to the agreed meeting point.",
      },
    ],
    galleryHeading: "Minneriya Safari Gallery",
    informationHeading: "Important Information",
    information: [
      {
        _key: "info1",
        icon: "🐘",
        title: "Wildlife Sightings",
        description: "Wild animals move freely, so sightings are never guaranteed.",
      },
      {
        _key: "info2",
        icon: "👕",
        title: "What to Wear",
        description: "Wear comfortable clothing suitable for an outdoor safari.",
      },
      {
        _key: "info3",
        icon: "🌿",
        title: "Respect Wildlife",
        description: "Follow park rules and maintain a respectful distance from animals.",
      },
    ],
    relatedActivities: [],
    seoTitle: "Minneriya Elephant Safari | Sri Lanka Elite",
    seoDescription:
      "Discover Minneriya National Park on a jeep safari and look for Sri Lanka's wild elephants and other wildlife.",
  },

  {
    _id: "activity-kandy-cultural-dance-show",
    _type: "activity",
    title: "Kandy Cultural Dance Show",
    slug: { _type: "slug", current: "kandy-cultural-dance-show" },
    category: "Cultural Experiences",
    location: "Kandy",
    shortDescription:
      "Experience traditional Sri Lankan dance, colourful costumes and rhythmic drumming at a cultural performance in Kandy.",
    featured: true,
    displayOrder: 4,
    published: false,
    heroSubtitle: "Experience the Rhythm of Sri Lankan Culture",
    heroDescription:
      "Discover the colour, music and traditions of Sri Lanka through an engaging cultural dance performance in the historic city of Kandy.",
    heroHighlights: [
      { _key: "h1", icon: "💃", label: "Traditional Dance" },
      { _key: "h2", icon: "🥁", label: "Live Drumming" },
      { _key: "h3", icon: "📍", label: "Kandy" },
    ],
    heroButtonText: "Book Your Experience",
    introHeading: "A Celebration of Sri Lankan Heritage",
    description:
      "Kandy is one of Sri Lanka's important cultural centres. Traditional dance performances showcase regional dance styles, elaborate costumes, rhythmic drumming and cultural traditions passed down through generations. It is a memorable way to experience the island's performing arts.",
    highlights: [
      {
        _key: "a1",
        icon: "💃",
        title: "Traditional Dance",
        description: "Enjoy performances inspired by Sri Lanka's regional dance traditions.",
      },
      {
        _key: "a2",
        icon: "🥁",
        title: "Traditional Drumming",
        description: "Experience the rhythms of traditional Sri Lankan drums.",
      },
      {
        _key: "a3",
        icon: "🎭",
        title: "Colourful Costumes",
        description: "See traditional costumes and performance styles.",
      },
    ],
    packages: [
      {
        _key: "p1",
        name: "Cultural Dance Performance",
        description: "Admission to a scheduled cultural dance performance in Kandy, subject to venue availability.",
        duration: "Approximately 1 hour",
        startTime: "Evening",
        endTime: "Evening",
        currency: "USD",
        priceDescription: "Price to be confirmed",
        features: [
          "Traditional dance performances",
          "Live traditional drumming",
          "Cultural entertainment",
        ],
      },
    ],
    bookingHeading: "Reserve Your Cultural Experience",
    bookingDescription: "Performance times and availability should be confirmed before booking.",
    enableDateSelection: true,
    enableGuestSelection: true,
    enablePickupLocation: true,
    bookingButtonText: "Check Availability & Book",
    includedHeading: "What's Included in Your Experience",
    includes: [
      {
        _key: "i1",
        icon: "🎟️",
        title: "Performance Admission",
        description: "Admission according to the confirmed ticket category.",
      },
    ],
    excludes: [
      "Transport unless separately arranged",
      "Meals and refreshments",
      "Personal expenses",
    ],
    itineraryHeading: "Your Cultural Experience",
    itinerary: [
      {
        _key: "s1",
        title: "Arrive at the Venue",
        description: "Arrive at the confirmed performance venue before the show.",
      },
      {
        _key: "s2",
        title: "Enjoy the Performance",
        description: "Watch traditional dances and live drumming.",
      },
      {
        _key: "s3",
        title: "End of Experience",
        description: "The performance concludes and you can continue your evening in Kandy.",
      },
    ],
    galleryHeading: "Kandy Cultural Experience Gallery",
    informationHeading: "Important Information",
    information: [
      {
        _key: "info1",
        icon: "⏰",
        title: "Performance Time",
        description: "Confirm the current show schedule before travelling.",
      },
      {
        _key: "info2",
        icon: "🎟️",
        title: "Ticket Availability",
        description: "Advance booking is recommended during busy travel periods.",
      },
      {
        _key: "info3",
        icon: "📷",
        title: "Photography",
        description: "Follow the venue's photography and recording rules.",
      },
    ],
    relatedActivities: [],
    seoTitle: "Kandy Cultural Dance Show | Sri Lanka Elite",
    seoDescription:
      "Experience traditional Sri Lankan dance, drumming and cultural performances in Kandy.",
  },

  {
    _id: "activity-ella-scenic-train-experience",
    _type: "activity",
    title: "Ella Scenic Train Experience",
    slug: { _type: "slug", current: "ella-scenic-train-experience" },
    category: "Nature & Wildlife",
    location: "Ella",
    shortDescription:
      "Enjoy a scenic railway journey through Sri Lanka's hill country, passing tea plantations, green valleys, mountain views and historic railway bridges.",
    featured: true,
    displayOrder: 5,
    published: false,
    heroSubtitle: "Journey Through the Beautiful Hill Country",
    heroDescription:
      "Discover the beauty of Sri Lanka's hill country by train, with breathtaking scenery along one of the island's most celebrated railway routes.",
    heroHighlights: [
      { _key: "h1", icon: "🚂", label: "Scenic Train Journey" },
      { _key: "h2", icon: "🌿", label: "Tea Country Views" },
      { _key: "h3", icon: "📍", label: "Ella" },
    ],
    heroButtonText: "Plan Your Train Journey",
    introHeading: "A Railway Journey Through the Hill Country",
    description:
      "The railway journey through Sri Lanka's central highlands is known for its beautiful mountain scenery, tea plantations, tunnels and bridges. Travellers can enjoy changing landscapes as the train moves through the hill country towards Ella. Train schedules, seats and ticket availability vary.",
    highlights: [
      {
        _key: "a1",
        icon: "🚂",
        title: "Scenic Railway",
        description: "Experience a memorable journey through Sri Lanka's hill country.",
      },
      {
        _key: "a2",
        icon: "🍃",
        title: "Tea Plantations",
        description: "See the green tea-growing landscapes along the route.",
      },
      {
        _key: "a3",
        icon: "🌉",
        title: "Historic Bridges",
        description: "Enjoy views of iconic railway bridges and mountain scenery.",
      },
    ],
    packages: [
      {
        _key: "p1",
        name: "Scenic Train Journey",
        description: "A train journey on a selected route towards or from Ella, subject to schedule and ticket availability.",
        duration: "Varies by route",
        startTime: "According to train schedule",
        endTime: "According to train schedule",
        currency: "USD",
        priceDescription: "Ticket and transport price to be confirmed",
        features: [
          "Selected scenic railway route",
          "Train ticket assistance subject to availability",
          "Travel planning assistance",
        ],
      },
    ],
    bookingHeading: "Plan Your Ella Train Experience",
    bookingDescription: "Train schedules, ticket classes and seat availability must be confirmed before travel.",
    enableDateSelection: true,
    enableGuestSelection: true,
    enablePickupLocation: true,
    bookingButtonText: "Check Availability & Book",
    includedHeading: "What's Included in Your Experience",
    includes: [
      {
        _key: "i1",
        icon: "🗺️",
        title: "Journey Planning",
        description: "Assistance with selecting a suitable train route.",
      },
      {
        _key: "i2",
        icon: "🎟️",
        title: "Ticket Assistance",
        description: "Train ticket arrangements if available and confirmed.",
      },
    ],
    excludes: [
      "Train tickets unless confirmed",
      "Private road transport unless separately arranged",
      "Meals and refreshments",
      "Personal expenses",
    ],
    itineraryHeading: "Your Scenic Train Journey",
    itinerary: [
      {
        _key: "s1",
        title: "Reach the Railway Station",
        description: "Arrive at the confirmed departure station ahead of the train.",
      },
      {
        _key: "s2",
        title: "Board the Train",
        description: "Board the train using your confirmed ticket and seat details.",
      },
      {
        _key: "s3",
        title: "Enjoy the Hill Country",
        description: "Take in views of tea plantations, valleys, mountains and railway landmarks.",
      },
      {
        _key: "s4",
        title: "Arrive at Your Destination",
        description: "Arrive at the selected station and continue your journey.",
      },
    ],
    galleryHeading: "Ella Train Experience Gallery",
    informationHeading: "Important Information",
    information: [
      {
        _key: "info1",
        icon: "🎟️",
        title: "Train Tickets",
        description: "Ticket availability and reservation rules vary by route and date.",
      },
      {
        _key: "info2",
        icon: "⏰",
        title: "Train Schedules",
        description: "Confirm the latest train timetable before your journey.",
      },
      {
        _key: "info3",
        icon: "🧳",
        title: "Travel Preparation",
        description: "Arrive early and keep your ticket and belongings secure.",
      },
    ],
    relatedActivities: [],
    seoTitle: "Ella Scenic Train Experience | Sri Lanka Elite",
    seoDescription:
      "Plan a scenic train journey through Sri Lanka's hill country, tea plantations and mountain landscapes around Ella.",
  },
];

async function seedActivities() {
  console.log("Starting activity import...");

  const transaction = client.transaction();

  for (const activity of activities) {
    transaction.createIfNotExists(activity);
  }

  const result = await transaction.commit();

  console.log(`Import completed. ${activities.length} activity records checked.`);
  console.log("Existing documents with the same IDs were not overwritten.");
  console.log("New activity IDs:");

  for (const activity of activities) {
    console.log(`- ${activity._id}`);
  }

  console.log("Transaction result:", result.transactionId);
  console.log("These activities are saved as unpublished content.");
  console.log("Add images and confirm prices before publishing.");
}

seedActivities().catch((error) => {
  console.error("Activity import failed:", error);
  process.exit(1);
});

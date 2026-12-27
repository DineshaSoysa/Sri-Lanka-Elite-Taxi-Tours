
import { createClient } from "next-sanity";
import { createHash } from "node:crypto";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !token) {
  throw new Error("Missing Sanity environment variables in .env.local");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token,
});

// Indicative one-way prices per vehicle in LKR.
// Confirm actual operating costs before publishing.

const routes = [
  {
    pickup: "Colombo Airport (CMB)",
    dropoff: "Colombo",
    duration: "45 minutes – 1.5 hours",
    distance: "35 km",
    road: "Colombo–Katunayake Expressway (E03)",
    price: 12000,
    overview: "Travel from Bandaranaike International Airport to Colombo, Sri Lanka's commercial capital. Enjoy convenient private transportation to your hotel, business location or city destination.",
    description: "Your driver will meet you at the agreed airport pickup point and take you to your destination in Colombo. The journey generally follows the Colombo–Katunayake Expressway, depending on traffic and your drop-off location.",
  },
  {
    pickup: "Colombo Airport (CMB)",
    dropoff: "Kandy",
    duration: "3 – 3.5 hours",
    distance: "115 km",
    road: "E03 Expressway and A1 Kandy Road",
    price: 28000,
    overview: "A private airport transfer to Kandy, the historic hill-country city known for the Temple of the Tooth Relic, Kandy Lake and its cultural heritage.",
    description: "Meet your driver at the airport and travel towards Kandy through central Sri Lanka. The route uses the expressway where suitable before continuing along the main Kandy Road. Journey time depends on traffic and road conditions.",
  },
  {
    pickup: "Colombo Airport (CMB)",
    dropoff: "Sigiriya",
    duration: "4 – 4.5 hours",
    distance: "175 km",
    road: "A6 route via Dambulla",
    price: 35000,
    overview: "Travel from Colombo Airport to Sigiriya, home of the famous Lion Rock Fortress and the Cultural Triangle of Sri Lanka.",
    description: "Your private driver will collect you from the airport and travel inland towards Dambulla and Sigiriya. The journey passes through rural landscapes and local towns. Travel time depends on traffic and stops.",
  },
  {
    pickup: "Colombo Airport (CMB)",
    dropoff: "Ella",
    duration: "5.5 – 6.5 hours",
    distance: "230 km",
    road: "Southern Expressway and hill-country roads",
    price: 42000,
    overview: "Enjoy a private journey from Colombo Airport to Ella, a scenic hill-country destination famous for mountain views, tea plantations and the Nine Arch Bridge.",
    description: "The journey begins at the airport and continues towards Sri Lanka's southern and central highlands. The final section follows winding hill-country roads towards Ella. Allow extra time for traffic, weather and mountain-road conditions.",
  },
  {
    pickup: "Colombo Airport (CMB)",
    dropoff: "Nuwara Eliya",
    duration: "5 – 5.5 hours",
    distance: "180 km",
    road: "A5 route via Kandy and Ramboda",
    price: 38000,
    overview: "A private transfer to Nuwara Eliya, the cool-climate hill-country town surrounded by tea estates, mountains and scenic landscapes.",
    description: "Travel from the airport towards the central highlands and continue through the mountain roads leading to Nuwara Eliya. Journey time varies with traffic and weather.",
  },
  {
    pickup: "Colombo Airport (CMB)",
    dropoff: "Galle",
    duration: "2 – 2.5 hours",
    distance: "155 km",
    road: "Southern Expressway (E01)",
    price: 25000,
    overview: "Travel directly from Colombo Airport to Galle, a historic southern coastal city known for Galle Fort, beaches and colonial architecture.",
    description: "Your driver will collect you from the airport and use the Southern Expressway for much of the journey. The final section continues towards Galle and your selected accommodation or drop-off point.",
  },
  {
    pickup: "Colombo Airport (CMB)",
    dropoff: "Bentota",
    duration: "1.5 – 2 hours",
    distance: "110 km",
    road: "E03 and Southern Expressway (E01)",
    price: 20000,
    overview: "A convenient private transfer from Colombo Airport to Bentota, a popular beach destination on Sri Lanka's southwest coast.",
    description: "Travel from the airport towards the southwest coast, using expressway connections where suitable. Your driver will take you directly to your hotel or requested destination in Bentota.",
  },
  {
    pickup: "Colombo",
    dropoff: "Kandy",
    duration: "3 – 3.5 hours",
    distance: "115 km",
    road: "A1 Colombo–Kandy Road",
    price: 25000,
    overview: "A private road transfer from Colombo to Kandy, connecting the capital with Sri Lanka's cultural hill-country city.",
    description: "Your driver will collect you from your Colombo pickup location and travel towards Kandy along the main Colombo–Kandy route. The journey passes through towns and changing landscapes before reaching the central highlands.",
  },
  {
    pickup: "Kandy",
    dropoff: "Nuwara Eliya",
    duration: "2.5 – 3 hours",
    distance: "75 km",
    road: "A5 route via Gampola and Ramboda",
    price: 22000,
    overview: "Travel from Kandy to Nuwara Eliya through Sri Lanka's beautiful central highlands, with tea estates, mountain scenery and waterfalls along the way.",
    description: "The route leaves Kandy and continues through Gampola towards the Ramboda area before reaching Nuwara Eliya. Travel time can change with traffic and weather.",
  },
  {
    pickup: "Ella",
    dropoff: "Yala",
    duration: "2.5 – 3 hours",
    distance: "95 km",
    road: "A23 and southern regional roads",
    price: 24000,
    overview: "A private transfer from Ella to the Yala area, connecting the hill country with one of Sri Lanka's best-known wildlife destinations.",
    description: "Leave Ella and travel south-east through the changing landscapes of the Uva and southern regions. Your driver can take you to your selected Yala-area hotel, safari meeting point or agreed drop-off location.",
  },
  {
    pickup: "Ella",
    dropoff: "Kandy",
    duration: "4 – 5 hours",
    distance: "135 km",
    road: "A16 and A5 hill-country roads",
    price: 30000,
    overview: "A scenic private transfer from Ella to Kandy through Sri Lanka's central highlands and mountain landscapes.",
    description: "Travel from Ella towards Bandarawela and the central highlands before continuing to Kandy. This journey follows winding mountain roads, so travel time depends on traffic, weather and road conditions.",
  },
  {
    pickup: "Ella",
    dropoff: "Nuwara Eliya",
    duration: "2.5 – 3 hours",
    distance: "55 km",
    road: "A16 and A5 via Bandarawela",
    price: 20000,
    overview: "A private hill-country transfer from Ella to Nuwara Eliya, passing through tea-growing landscapes and scenic mountain roads.",
    description: "Your driver will collect you in Ella and travel towards Bandarawela before continuing to Nuwara Eliya. The route includes winding highland roads and journey times can vary depending on weather and traffic.",
  },
  {
    pickup: "Ella",
    dropoff: "Mirissa",
    duration: "3.5 – 4.5 hours",
    distance: "180 km",
    road: "A23, A2 and southern coastal roads",
    price: 30000,
    overview: "Travel from the hill-country town of Ella to Mirissa, a popular southern beach destination known for its coastline and relaxed atmosphere.",
    description: "The route descends from the central highlands towards Sri Lanka's southern region before continuing to Mirissa. Your driver will take you to your selected hotel or agreed coastal drop-off point.",
  },
  {
    pickup: "Galle",
    dropoff: "Mirissa",
    duration: "45 minutes – 1 hour",
    distance: "35 km",
    road: "A2 Southern Coastal Road",
    price: 12000,
    overview: "A short private coastal transfer from historic Galle to Mirissa, with convenient hotel-to-hotel transportation along Sri Lanka's southern coast.",
    description: "Travel east from Galle along the southern coastal road towards Weligama and Mirissa. Your driver will collect you from your chosen location and take you directly to your destination.",
  },
  {
    pickup: "Galle",
    dropoff: "Yala",
    duration: "3 – 3.5 hours",
    distance: "175 km",
    road: "Southern Expressway connections and southern regional roads",
    price: 32000,
    overview: "Connect Galle's historic southern coast with the Yala region through a comfortable private transfer across southern Sri Lanka.",
    description: "Your driver will collect you in Galle and travel towards the Yala area using suitable main roads. The journey passes through southern towns and countryside before reaching your selected accommodation or safari meeting point.",
  },
  {
    pickup: "Sigiriya",
    dropoff: "Kandy",
    duration: "2.5 – 3 hours",
    distance: "90 km",
    road: "A9 route via Dambulla and Matale",
    price: 24000,
    overview: "A private transfer from Sigiriya to Kandy, connecting the Cultural Triangle with Sri Lanka's historic hill-country capital.",
    description: "Travel from Sigiriya towards Dambulla and Matale before continuing to Kandy. The journey passes through rural landscapes and central Sri Lankan towns. Travel time depends on traffic and road conditions.",
  },
  {
    pickup: "Sigiriya",
    dropoff: "Trincomalee",
    duration: "2.5 – 3 hours",
    distance: "100 km",
    road: "A6 and A12 route connections",
    price: 25000,
    overview: "Travel from Sigiriya to Trincomalee, an east-coast destination known for its beaches, historic harbour and nearby Nilaveli coastline.",
    description: "Your driver will collect you in Sigiriya and travel east towards Trincomalee using the main regional roads. The journey passes through rural landscapes before reaching the east coast and your selected destination.",
  },
];

const priceNote =
  "Indicative one-way price per vehicle in LKR. Final quotation depends on vehicle selection, exact pickup and drop-off points, travel date and additional stops. Contact us to confirm availability and pricing.";

const inclusions = [
  "Private air-conditioned vehicle",
  "Professional driver",
  "Fuel for the agreed route",
  "Pickup and drop-off at agreed locations",
  "Standard road and expressway charges where applicable",
];

const exclusions = [
  "Meals and refreshments",
  "Entrance tickets and attraction fees",
  "Personal expenses",
  "Additional stops not included in the agreed itinerary",
  "Overtime or route changes",
  "Driver accommodation for journeys requiring an overnight stay, if applicable",
];

const serviceBenefits = [
  "Private door-to-door transportation",
  "Professional local driver",
  "Air-conditioned vehicle",
  "Flexible pickup arrangements",
  "No shared passengers",
  "Advance booking available",
  "Direct hotel or accommodation drop-off",
];

function makeKey(value) {
  return createHash("sha1")
    .update(value)
    .digest("hex")
    .slice(0, 12);
}

function makeFaqs(route) {
  const { pickup, dropoff } = route;

  return [
    {
      _key: makeKey(`${pickup}-${dropoff}-booking`),
      question: `How can I book a transfer from ${pickup} to ${dropoff}?`,
      answer: `Contact Sri Lanka Elite Taxi & Tours through WhatsApp with your travel date, pickup time, passenger count and destination. We will confirm availability and provide a final quotation.`,
    },
    {
      _key: makeKey(`${pickup}-${dropoff}-duration`),
      question: `How long does the journey from ${pickup} to ${dropoff} take?`,
      answer: `The estimated journey time is ${route.duration}. Actual travel time may vary depending on traffic, weather, road conditions and exact pickup and drop-off locations.`,
    },
    {
      _key: makeKey(`${pickup}-${dropoff}-private`),
      question: "Is this a private transfer?",
      answer: "Yes. The vehicle is reserved for your travelling party rather than shared with unrelated passengers.",
    },
    {
      _key: makeKey(`${pickup}-${dropoff}-price`),
      question: "What is included in the transfer price?",
      answer: "The indicative price is for a one-way private transfer. The final quotation will confirm the vehicle, route, included charges and any additional requirements before your booking is confirmed.",
    },
    {
      _key: makeKey(`${pickup}-${dropoff}-stops`),
      question: "Can we request stops during the journey?",
      answer: "Stops can be discussed when making your booking. Please tell us in advance if you would like sightseeing, meal or rest stops so that the route, timing and quotation can be agreed.",
    },
    {
      _key: makeKey(`${pickup}-${dropoff}-luggage`),
      question: "Can I bring luggage?",
      answer: "Yes. Please share the number and approximate size of your suitcases when booking. We will recommend a suitable vehicle based on your passenger and luggage requirements.",
    },
  ];
}

function makeUsefulInformation(route) {
  return [
    {
      _key: makeKey(`${route.pickup}-${route.dropoff}-pickup`),
      title: "Pickup arrangements",
      description: "Confirm your exact pickup address, preferred departure time and contact number when booking. For airport pickups, provide your flight number and arrival details.",
    },
    {
      _key: makeKey(`${route.pickup}-${route.dropoff}-duration`),
      title: "Journey time",
      description: `The estimated journey time is ${route.duration}. Allow additional time for traffic, weather, road conditions and any agreed stops.`,
    },
    {
      _key: makeKey(`${route.pickup}-${route.dropoff}-luggage`),
      title: "Passengers and luggage",
      description: "Share the number of passengers and the amount of luggage before confirming your vehicle. Vehicle suitability depends on both passenger seats and luggage space.",
    },
    {
      _key: makeKey(`${route.pickup}-${route.dropoff}-stops`),
      title: "Additional stops",
      description: "Please request sightseeing, meal or rest stops in advance. Additional distance or waiting time may affect the final quotation.",
    },
  ];
}

function makeVehicleOptions(route, existingVehicles = []) {
  const options = [
    {
      name: "Standard Sedan",
      passengers: "1–3 Passengers",
      luggage: "Up to 3 medium suitcases",
      multiplier: 1,
    },
    {
      name: "SUV",
      passengers: "1–4 Passengers",
      luggage: "Up to 4 medium suitcases",
      multiplier: 1.35,
    },
    {
      name: "Passenger Van",
      passengers: "1–6 Passengers",
      luggage: "Up to 6 medium suitcases, subject to configuration",
      multiplier: 1.7,
    },
  ];

  return options.map((vehicle) => {
    const oldVehicle = existingVehicles.find(
      (item) => item.name === vehicle.name
    );

    return {
      _key:
        oldVehicle?._key ||
        makeKey(`${route.pickup}-${route.dropoff}-${vehicle.name}`),
      name: vehicle.name,
      passengers: vehicle.passengers,
      luggage: vehicle.luggage,
      price: Math.round((route.price * vehicle.multiplier) / 500) * 500,
      available: true,
      ...(oldVehicle?.image ? { image: oldVehicle.image } : {}),
    };
  });
}

function makeBookingMessage(route) {
  return `Hello Sri Lanka Elite Taxi & Tours. I would like to book a private one-way transfer from ${route.pickup} to ${route.dropoff}. Please confirm availability and the final price. My travel date, pickup time, passenger count and luggage details are:`;
}

function makeSeoTitle(route) {
  return `Private Transfer ${route.pickup} to ${route.dropoff} | Sri Lanka Elite Taxi & Tours`;
}

function makeSeoDescription(route) {
  return `Book a private transfer from ${route.pickup} to ${route.dropoff} with Sri Lanka Elite Taxi & Tours. Enjoy comfortable air-conditioned transportation with a professional driver. Contact us for availability and a quotation.`;
}

async function updateTransfers() {
  console.log(`Starting update for ${routes.length} existing transfers...`);

  let updated = 0;
  const missing = [];

  for (let index = 0; index < routes.length; index++) {
    const route = routes[index];

    const existing = await client.fetch(
      `*[
        _type == "transfer" &&
        pickupLocation == $pickup &&
        dropoffLocation == $dropoff
      ][0]{
        _id,
        vehicleOptions[]{
          _key,
          name,
          image
        }
      }`,
      {
        pickup: route.pickup,
        dropoff: route.dropoff,
      }
    );

    if (!existing) {
      console.log(`NOT FOUND: ${route.pickup} -> ${route.dropoff}`);
      missing.push(`${route.pickup} -> ${route.dropoff}`);
      continue;
    }

    const patch = {
      shortDescription:
        `Enjoy a comfortable private transfer from ${route.pickup} to ${route.dropoff} with Sri Lanka Elite Taxi & Tours. Travel in an air-conditioned vehicle with a professional driver. Contact us to confirm availability and your final quotation.`,

      startingPrice: route.price,
      priceNote,
      displayOrder: index + 1,

      duration: route.duration,
      distance: route.distance,
      routeOverview: route.overview,
      routeDescription: route.description,
      routeName: route.road,
      serviceBenefits,

      vehicleOptions: makeVehicleOptions(
        route,
        existing.vehicleOptions || []
      ),

      inclusions,
      exclusions,
      usefulInformation: makeUsefulInformation(route),
      customTransferMessage: makeBookingMessage(route),

      faqs: makeFaqs(route),

      seoTitle: makeSeoTitle(route),
      seoDescription: makeSeoDescription(route),
    };

    await client.patch(existing._id).set(patch).commit();

    updated++;

    console.log(
      `UPDATED ${updated}/${routes.length}: ${route.pickup} -> ${route.dropoff}`
    );
  }

  console.log("\nTRANSFER UPDATE FINISHED");
  console.log(`Successfully updated: ${updated}`);
  console.log(`Not found: ${missing.length}`);

  if (missing.length > 0) {
    console.log("\nRoutes not found:");
    missing.forEach((route) => console.log(`- ${route}`));
  }

  console.log("\nExisting document IDs and slugs were preserved.");
  console.log("Existing header, featured and gallery images were preserved.");
  console.log("Matching vehicle images were preserved.");
  console.log("Published status was not changed.");
}

updateTransfers().catch((error) => {
  console.error("Transfer update failed:", error);
  process.exit(1);
});

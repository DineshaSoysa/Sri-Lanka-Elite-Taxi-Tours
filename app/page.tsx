import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "../sections/Hero";
import Features from "@/sections/Features";
import Tours from "@/sections/Tours";
import Fleet from "@/sections/Fleet";
import PlanTrip from "@/sections/PlanTrip";
import Reviews from "@/sections/Reviews";
import CTASection from "@/sections/CTAsection";
import Destinations from "@/sections/Destinations";
import Booking from "@/sections/Booking";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Booking/>
      <Features/>
<Tours mode="slider" limit={6} />
      <Fleet/>
      <Destinations/>
       <Reviews/>
      <CTASection/>
      <Footer />
    </main>
  );
}
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import BookTour from "@/sections/BookTour";
import Tours from "@/sections/Tours";

export default function ToursPage() {
  return (
    <main>
       

      {/* Booking form */}
      <BookTour />

      {/* ⭐ ADD THIS — THIS SHOWS YOUR TOUR CARDS */}
      <Tours mode="grid" />

      
    </main>
  );
}
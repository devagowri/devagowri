import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BookingSearch from "@/components/BookingSearch";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import ExploreVarkala from "@/components/ExploreVarkala";
import Location from "@/components/Location";
import Gallery from "@/components/Gallery";
import SiteFooter from "@/components/SiteFooter";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <BookingSearch />
      <About />
      <Rooms />
      <Gallery />
      <ExploreVarkala />
      <Location />
      <SiteFooter />
    </>
  );
}

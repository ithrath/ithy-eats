import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Hours from "@/components/Hours";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Hours />
      <Menu />
      <Gallery />
      <Booking />
      <Contact />
      <Footer />
    
    </main>
  );
}
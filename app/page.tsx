import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Videos from "./components/Videos";
import Stats from "./components/Stats";
import Social from "./components/Social";
import Testimonials from "./components/Testimonials";
import Premium from "./components/Premium";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Videos />
      <Stats />
      <Social />
      <Testimonials />
      <Premium />
      <Contact />
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </>
  );
}
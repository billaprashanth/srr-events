import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Trending from "@/components/Trending";
import Celebrations from "@/components/Celebrations";
import Weddings from "@/components/Weddings";
import Reels from "@/components/Reels";
import Process from "@/components/Process";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Muggu } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Trending />
        <Celebrations />
        <Muggu />
        <Weddings />
        <Reels />
        <Process />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

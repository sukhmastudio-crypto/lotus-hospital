import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import Doctor from "@/components/sections/Doctor";
import Facilities from "@/components/sections/Facilities";
import Statistics from "@/components/sections/Statistics";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Premium Multi-Speciality Hospital in Panipat"
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhyChooseUs />
      <Services />
      <Doctor />
      <Facilities />
      <Statistics />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Contact />
    </>
  );
}

import Hero from "@/components/home/Hero";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import LatestListings from "@/components/home/LatestListings";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <Services />
      <WhyChooseUs />
      <Stats />
      <Testimonials />
      <LatestListings />
      <ContactCTA />
    </>
  );
}

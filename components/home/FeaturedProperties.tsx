import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import PropertyGrid from "@/components/properties/PropertyGrid";
import Reveal from "@/components/ui/Reveal";
import { getFeaturedProperties } from "@/data/properties";

export default function FeaturedProperties() {
  const featured = getFeaturedProperties(3);

  return (
    <section className="bg-cream py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Portfolio"
              title="Handpicked"
              accent="signature homes"
              description="A curated selection of our most exceptional listings, each chosen for its architecture, position and enduring value."
            />
          </Reveal>
          <Reveal delay={0.15}>
            <Button href="/properties" variant="dark" className="hidden sm:inline-flex">
              View All Properties
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <PropertyGrid properties={featured} className="mt-14" />

        <div className="mt-10 sm:hidden">
          <Button href="/properties" variant="dark" className="w-full">
            View All Properties
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}

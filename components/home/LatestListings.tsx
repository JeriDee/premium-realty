import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import PropertyGrid from "@/components/properties/PropertyGrid";
import Reveal from "@/components/ui/Reveal";
import { getLatestProperties } from "@/data/properties";

export default function LatestListings() {
  const latest = getLatestProperties(4);

  return (
    <section className="bg-paper py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <SectionHeading
              eyebrow="Fresh on the Market"
              title="Latest"
              accent="listings"
              description="Newly available residences and investment opportunities, updated as they come to market."
            />
          </Reveal>
          <Reveal delay={0.15}>
            <Button href="/properties" variant="outline" className="hidden sm:inline-flex">
              Browse Everything
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <PropertyGrid properties={latest} columns={2} className="mt-14" />

        <div className="mt-10 sm:hidden">
          <Button href="/properties" variant="outline" className="w-full">
            Browse Everything
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}

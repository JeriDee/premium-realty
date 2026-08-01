import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import PropertyFilters from "@/components/properties/PropertyFilters";
import Container from "@/components/ui/Container";
import { properties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Browse our portfolio of luxury homes, apartments, penthouses and investment properties across Lagos, Abuja and beyond.",
};

export default function PropertiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Portfolio"
        title="Curated"
        accent="properties"
        description="Explore a hand-selected portfolio of exceptional residences and investment opportunities across Nigeria's most desirable addresses."
        breadcrumb="Properties"
      />

      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <PropertyFilters properties={properties} />
        </Container>
      </section>

      <section className="border-t border-line bg-cream py-16 sm:py-20">
        <Container>
          <p className="eyebrow eyebrow-line">Search by Area</p>
          <p className="mt-4 max-w-2xl font-display text-3xl font-medium text-ink sm:text-4xl">
            From the coast of <em className="italic text-gold">Lagos</em> to
            the green districts of <em className="italic text-gold">Abuja</em>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {Array.from(new Set(properties.map((p) => p.city))).map((city) => (
              <a
                key={city}
                href="/contact"
                className="rounded-sm border border-line bg-white px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:border-gold hover:text-gold-dark"
              >
                {city}
              </a>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

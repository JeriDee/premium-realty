import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  Building2,
  Calendar,
} from "lucide-react";
import Container from "@/components/ui/Container";
import PropertyGallery from "@/components/properties/PropertyGallery";
import FeaturesList from "@/components/properties/FeaturesList";
import AmenitiesGrid from "@/components/properties/AmenitiesGrid";
import PaymentPlan from "@/components/properties/PaymentPlan";
import InspectionForm from "@/components/properties/InspectionForm";
import PropertyGrid from "@/components/properties/PropertyGrid";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { formatNaira, formatArea } from "@/lib/format";
import {
  getPropertyBySlug,
  getRelatedProperties,
  properties,
  type Property,
} from "@/data/properties";
import { site } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: `${property.title} — ${property.location}`,
    description: property.description.slice(0, 160),
    openGraph: { images: [property.image] },
  };
}

const statusStyles: Record<Property["status"], string> = {
  "For Sale": "bg-gold text-ink",
  "For Rent": "bg-white text-ink",
  "New Launch": "bg-primary text-white",
  Exclusive: "bg-ink text-gold-light",
};

function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-sm border border-line bg-cream/60 px-5 py-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-primary text-gold-light">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          {label}
        </p>
        <p className="mt-0.5 font-display text-lg font-semibold text-ink">
          {value}
        </p>
      </div>
    </div>
  );
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const related = getRelatedProperties(property, 3);

  return (
    <>
      {/* Header */}
      <section className="bg-primary-deep pb-20 pt-36 sm:pt-44">
        <Container>
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs">
              <Link
                href="/"
                className="uppercase tracking-[0.22em] text-white/50 transition-colors hover:text-gold"
              >
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-gold" />
              <Link
                href="/properties"
                className="uppercase tracking-[0.22em] text-white/50 transition-colors hover:text-gold"
              >
                Properties
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-gold" />
              <span className="truncate uppercase tracking-[0.22em] text-gold">
                {property.title}
              </span>
            </nav>

            <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={cn(
                      "rounded-sm px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]",
                      statusStyles[property.status]
                    )}
                  >
                    {property.status}
                  </span>
                  <span className="rounded-sm border border-white/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    {property.type}
                  </span>
                </div>
                <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {property.title}
                </h1>
                <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
                  <MapPin className="h-4 w-4 text-gold" />
                  {property.location}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Price
                </p>
                <p className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
                  {formatNaira(property.price)}
                  {property.priceSuffix && (
                    <span className="text-lg font-normal text-white/60">
                      {" "}
                      {property.priceSuffix}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Gallery */}
      <section className="bg-paper pb-20">
        <Container className="-mt-12">
          <Reveal>
            <PropertyGallery images={property.gallery} title={property.title} />
          </Reveal>
        </Container>
      </section>

      {/* Overview + sidebar */}
      <section className="bg-paper pb-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_360px]">
            {/* Main column */}
            <div>
              {/* Specs */}
              <Reveal>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <Spec
                    icon={BedDouble}
                    label="Bedrooms"
                    value={String(property.bedrooms)}
                  />
                  <Spec
                    icon={Bath}
                    label="Bathrooms"
                    value={String(property.bathrooms)}
                  />
                  <Spec
                    icon={Ruler}
                    label="Area"
                    value={formatArea(property.area)}
                  />
                  <Spec
                    icon={Building2}
                    label="Type"
                    value={property.type}
                  />
                  <Spec
                    icon={Calendar}
                    label="Year Built"
                    value={String(property.yearBuilt)}
                  />
                  <Spec
                    icon={MapPin}
                    label="City"
                    value={property.city}
                  />
                </div>
              </Reveal>

              {/* Description */}
              <div className="mt-16">
                <Reveal>
                  <h2 className="font-display text-3xl font-medium text-ink">
                    Overview
                  </h2>
                  <div className="mt-2 h-px w-16 bg-gold" />
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
                    {property.description}
                  </p>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
                    {site.name} presents {property.title} — a rare offering in{" "}
                    {property.location}. This {property.type.toLowerCase()} has
                    been finished to an exceptional standard and is offered on
                    a {property.status.toLowerCase()} basis. We invite you to
                    arrange a private viewing to fully appreciate its position,
                    light and craftsmanship.
                  </p>
                </Reveal>
              </div>

              {/* Features */}
              <div className="mt-16">
                <Reveal>
                  <h2 className="font-display text-3xl font-medium text-ink">
                    Features
                  </h2>
                  <div className="mt-2 h-px w-16 bg-gold" />
                </Reveal>
                <div className="mt-6">
                  <FeaturesList features={property.features} />
                </div>
              </div>

              {/* Amenities */}
              <div className="mt-16">
                <Reveal>
                  <h2 className="font-display text-3xl font-medium text-ink">
                    Amenities
                  </h2>
                  <div className="mt-2 h-px w-16 bg-gold" />
                </Reveal>
                <div className="mt-6">
                  <AmenitiesGrid amenities={property.amenities} />
                </div>
              </div>
            </div>

            {/* Sticky sidebar */}
            <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
              <InspectionForm initialProperty={property} />
              <PaymentPlan plan={property.paymentPlan} />
            </div>
          </div>
        </Container>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-cream py-24">
          <Container>
            <Reveal>
              <p className="eyebrow eyebrow-line">Keep Exploring</p>
              <h2 className="mt-5 font-display text-3xl font-medium text-ink sm:text-4xl">
                Similar <em className="italic text-gold">properties</em>
              </h2>
            </Reveal>
            <PropertyGrid properties={related} className="mt-12" />
          </Container>
        </section>
      )}
    </>
  );
}

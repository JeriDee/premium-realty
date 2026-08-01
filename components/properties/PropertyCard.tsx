import Link from "next/link";
import Image from "next/image";
import { MapPin, BedDouble, Bath, Ruler, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatNaira, formatArea } from "@/lib/format";
import type { Property } from "@/data/properties";

const statusStyles: Record<Property["status"], string> = {
  "For Sale": "bg-gold text-ink",
  "For Rent": "bg-white/90 text-ink",
  "New Launch": "bg-primary text-white",
  Exclusive: "bg-ink/80 text-gold-light",
};

export default function PropertyCard({
  property,
  className,
}: {
  property: Property;
  className?: string;
}) {
  const {
    slug,
    title,
    image,
    price,
    priceSuffix,
    status,
    location,
    bedrooms,
    bathrooms,
    area,
    description,
  } = property;

  return (
    <Link
      href={`/properties/${slug}`}
      className={cn(
        "group block overflow-hidden rounded-lg border border-line bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgba(12,14,12,0.28)]",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-70" />

        <span
          className={cn(
            "absolute left-4 top-4 rounded-sm px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]",
            statusStyles[status]
          )}
        >
          {status}
        </span>

        <span className="absolute bottom-4 left-4 rounded-sm bg-ink/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          {property.type}
        </span>
      </div>

      {/* Body */}
      <div className="p-6">
        <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted">
          <MapPin className="h-3.5 w-3.5 text-gold" />
          {location}
        </p>
        <h3 className="mt-2.5 font-display text-xl font-semibold text-ink transition-colors duration-300 group-hover:text-primary">
          {title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {description}
        </p>

        <div className="mt-5 flex items-center gap-5 border-t border-line pt-5 text-sm text-ink">
          <span className="flex items-center gap-2">
            <BedDouble className="h-4 w-4 text-gold" />
            {bedrooms} <span className="text-muted">Beds</span>
          </span>
          <span className="flex items-center gap-2">
            <Bath className="h-4 w-4 text-gold" />
            {bathrooms} <span className="text-muted">Baths</span>
          </span>
          <span className="flex items-center gap-2">
            <Ruler className="h-4 w-4 text-gold" />
            {formatArea(area)}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="font-display text-xl font-semibold text-primary">
            {formatNaira(price)}
            {priceSuffix && (
              <span className="text-sm font-normal text-muted">
                {" "}
                {priceSuffix}
              </span>
            )}
          </p>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark transition-colors duration-300 group-hover:text-gold">
            View Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

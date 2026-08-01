import { cn } from "@/lib/utils";
import type { Property } from "@/data/properties";
import PropertyCard from "@/components/properties/PropertyCard";
import Reveal from "@/components/ui/Reveal";

interface PropertyGridProps {
  properties: Property[];
  columns?: 2 | 3;
  className?: string;
}

export default function PropertyGrid({
  properties,
  columns = 3,
  className,
}: PropertyGridProps) {
  return (
    <div
      className={cn(
        "grid gap-8",
        columns === 3
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2",
        className
      )}
    >
      {properties.map((property, i) => (
        <Reveal key={property.id} delay={Math.min(i * 0.08, 0.4)}>
          <PropertyCard property={property} className="h-full" />
        </Reveal>
      ))}
    </div>
  );
}

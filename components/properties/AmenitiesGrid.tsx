import { getAmenityIcon } from "@/components/properties/AmenityIcon";
import Reveal from "@/components/ui/Reveal";

export default function AmenitiesGrid({
  amenities,
}: {
  amenities: string[];
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {amenities.map((amenity, i) => {
        const Icon = getAmenityIcon(amenity);
        return (
          <Reveal key={amenity} delay={Math.min(i * 0.05, 0.3)}>
            <div className="flex items-center gap-3 rounded-sm border border-line bg-cream/60 p-4 transition-colors duration-300 hover:border-gold/60 hover:bg-cream">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-primary text-gold-light">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <span className="text-sm font-medium text-ink">{amenity}</span>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

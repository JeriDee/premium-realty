import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function FeaturesList({
  features,
}: {
  features: string[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {features.map((feature, i) => (
        <Reveal key={feature} delay={Math.min(i * 0.05, 0.3)}>
          <div className="flex items-start gap-3 rounded-sm border border-line bg-white p-4 transition-colors duration-300 hover:border-gold/60">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15">
              <Check className="h-3 w-3 text-gold-dark" />
            </span>
            <span className="text-sm leading-relaxed text-ink">{feature}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

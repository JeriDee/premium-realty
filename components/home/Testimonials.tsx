import Image from "next/image";
import { Star, Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const testimonials = [
  {
    quote:
      "From the first viewing to the final handover, everything was handled with absolute professionalism. They found us a home we never thought we could have.",
    name: "Ada O.",
    role: "Homeowner, Ikoyi",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Their advisory team guided my portfolio purchase with remarkable clarity. Transparent pricing and zero pressure — exactly what a first-time investor needs.",
    name: "Chinedu E.",
    role: "Property Investor, Lekki",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "As a diaspora buyer, the entire process felt effortless. Video viewings, thorough due diligence and a flawless remote handover. Truly world-class service.",
    name: "Tunde A.",
    role: "Diaspora Buyer, London",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-cream py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Client Words"
            title="Trusted by"
            accent="remarkable people"
            description="Placeholder testimonials. Replace these with real client feedback during rebranding."
          />
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={Math.min(i * 0.1, 0.3)}>
              <figure className="relative flex h-full flex-col rounded-lg border border-line bg-white p-8 card-shadow">
                <Quote className="absolute right-7 top-7 h-8 w-8 text-gold/25" />
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink/80">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-6">
                  <Image
                    src={t.avatar}
                    alt={`${t.name} — testimonial author`}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

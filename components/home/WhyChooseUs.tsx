import Image from "next/image";
import { ShieldCheck, Handshake, Key, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

const points = [
  {
    icon: ShieldCheck,
    title: "Verified & Vetted",
    description:
      "Every property passes rigorous title, structural and legal due diligence.",
  },
  {
    icon: Key,
    title: "White-Glove Service",
    description:
      "A dedicated advisor from first viewing to key handover — and beyond.",
  },
  {
    icon: MapPin,
    title: "Prime Locations Only",
    description:
      "We list exclusively in Nigeria's most sought-after neighbourhoods.",
  },
  {
    icon: Handshake,
    title: "Transparent Pricing",
    description:
      "Clear, upfront pricing and honest counsel. No hidden fees. Ever.",
  },
];

const collage = [
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80",
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-primary-deep py-24 sm:py-32">
      {/* Soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(700px circle at 15% 20%, rgba(198,161,91,0.12), transparent 60%)",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Image collage */}
          <Reveal from="right" className="relative">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div className="overflow-hidden rounded-lg">
                <Image
                  src={collage[0]}
                  alt="Luxury villa at night"
                  width={900}
                  height={600}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-12 -right-8 hidden w-52 overflow-hidden rounded-lg border-[6px] border-primary-deep sm:block lg:-right-16">
                <Image
                  src={collage[1]}
                  alt="Elegant living room interior"
                  width={700}
                  height={700}
                  className="aspect-square w-full object-cover"
                />
              </div>
              {/* Floating stat chip */}
              <div className="absolute -top-6 right-4 rounded-sm bg-gold px-5 py-3 text-center sm:right-8">
                <p className="font-display text-2xl font-bold leading-none text-ink">
                  15+
                </p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-ink/70">
                  Years of Excellence
                </p>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <Reveal>
              <SectionHeading
                dark
                eyebrow="Why Choose Us"
                title="The standard of"
                accent="discretion"
                description="We are more than brokers — we are stewards of some of Nigeria's most valuable addresses, trusted by discerning buyers, sellers and investors."
              />
            </Reveal>

            <div className="mt-12 space-y-7">
              {points.map((point, i) => (
                <Reveal key={point.title} delay={Math.min(i * 0.08, 0.35)}>
                  <div className="flex items-start gap-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-sm border border-gold/40 bg-gold/10 text-gold-light">
                      <point.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <Button href="/about" size="lg" className="mt-12">
                More About Us
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

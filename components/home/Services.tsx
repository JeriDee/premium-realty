import {
  Home,
  Key,
  Building2,
  ShieldCheck,
  TrendingUp,
  Gem,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const services = [
  {
    icon: Home,
    title: "Residential Sales",
    description:
      "Discreet, white-glove guidance through every step of buying a signature home.",
  },
  {
    icon: Key,
    title: "Luxury Rentals",
    description:
      "A hand-picked inventory of premium homes for short and long-term leases.",
  },
  {
    icon: Building2,
    title: "Development & Sales",
    description:
      "Off-plan acquisitions in landmark projects across Nigeria's prime districts.",
  },
  {
    icon: ShieldCheck,
    title: "Property Management",
    description:
      "Professional care for your asset — tenancy, maintenance and reporting.",
  },
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    description:
      "Data-driven counsel on high-yield opportunities and portfolio growth.",
  },
  {
    icon: Gem,
    title: "Valuation & Surveys",
    description:
      "Accurate independent valuations and due diligence you can bank on.",
  },
];

export default function Services() {
  return (
    <section className="bg-paper py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="What We Do"
            title="A complete"
            accent="real estate"
            description="From the first viewing to final handover, we manage every detail of your property journey."
          />
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={Math.min(i * 0.07, 0.4)}>
              <Link
                href="/properties"
                className="group flex h-full flex-col bg-white p-9 transition-colors duration-500 hover:bg-primary"
              >
                <span className="grid h-14 w-14 place-items-center rounded-sm bg-cream text-gold-dark transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                  <service.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-7 font-display text-xl font-semibold text-ink transition-colors duration-500 group-hover:text-white">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">
                  {service.description}
                </p>
                <span className="mt-7 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark transition-colors duration-500 group-hover:text-gold-light">
                  Learn More
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

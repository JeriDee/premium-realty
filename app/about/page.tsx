import type { Metadata } from "next";
import Image from "next/image";
import {
  Target,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Key,
  MapPin,
} from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Stats from "@/components/home/Stats";
import ContactCTA from "@/components/home/ContactCTA";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story, mission and values behind our luxury real estate firm.",
};

const pillars = [
  {
    icon: Target,
    title: "Mission",
    description:
      "To make world-class property ownership simple, transparent and rewarding for discerning clients across Nigeria.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "To be the most trusted name in African luxury real estate — the first call for exceptional addresses.",
  },
  {
    icon: HeartHandshake,
    title: "Values",
    description:
      "Integrity without compromise, discretion always, and a relentless pursuit of excellence in every transaction.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "Honest counsel and rigorous due diligence on every deal.",
  },
  {
    icon: Key,
    title: "Excellence",
    description: "White-glove service measured in the smallest details.",
  },
  {
    icon: MapPin,
    title: "Discretion",
    description: "Your ambitions and finances stay private. Always.",
  },
];

/* ── PLACEHOLDER TEAM ── */
const team = [
  {
    name: "A. Adewale",
    role: "Managing Director",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "N. Bello",
    role: "Head of Sales",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "K. Okonkwo",
    role: "Investment Advisor",
    avatar:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Z. Mohammed",
    role: "Head of Rentals",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  },
];

const storyImage =
  "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=1200&q=80";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="A legacy of"
        accent="discretion"
        description={`${site.name} was founded on a simple conviction: that the finest properties deserve the finest representation.`}
        breadcrumb="About"
      />

      {/* Story */}
      <section className="bg-paper py-24 sm:py-32">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
            <Reveal from="right">
              <div className="relative">
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src={storyImage}
                    alt="Elegant interior of a luxury residence"
                    width={1200}
                    height={800}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-4 rounded-sm bg-primary px-7 py-5 text-white shadow-xl sm:right-8">
                  <p className="font-display text-4xl font-semibold text-gold-light">
                    15+
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                    Years of Excellence
                  </p>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <SectionHeading
                  eyebrow="Who We Are"
                  title="The quiet authority in"
                  accent="luxury property"
                />
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-muted">
                  <p>
                    Founded in a single Ikoyi office, {site.name} has grown
                    into one of Nigeria&apos;s most respected luxury real estate
                    firms. We represent a portfolio of exceptional residences,
                    landmark developments and institutional-grade investment
                    opportunities.
                  </p>
                  <p>
                    What distinguishes us is not just the calibre of our homes
                    — it is the way we work. Discreet, meticulous and
                    relentlessly client-first, our advisors treat every
                    acquisition as a reflection of our own reputation.
                  </p>
                  <p>
                    Today we serve a growing community of homeowners, diaspora
                    buyers and investors, helping them secure the addresses
                    that define their lives.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Pillars */}
      <section className="bg-cream py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Purpose"
              title="Our"
              accent="compass"
            />
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={Math.min(i * 0.1, 0.3)}>
                <div className="flex h-full flex-col bg-white p-10">
                  <span className="grid h-14 w-14 place-items-center rounded-sm bg-gold/15 text-gold-dark">
                    <pillar.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-7 font-display text-2xl font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={Math.min(i * 0.08, 0.25)}>
                <div className="flex items-center gap-4 rounded-sm border border-line bg-white p-6">
                  <value.icon className="h-6 w-6 shrink-0 text-gold-dark" />
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      {value.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Stats />

      {/* Team */}
      <section className="bg-paper py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="The People"
              title="Meet our"
              accent="team"
              description="Placeholder profiles — replace with your own team during rebranding."
            />
          </Reveal>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={Math.min(i * 0.08, 0.3)}>
                <div className="group overflow-hidden rounded-lg border border-line bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={member.avatar}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      {member.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}

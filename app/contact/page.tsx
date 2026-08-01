import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/contact/ContactForm";
import SocialIcons from "@/components/SocialIcons";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with our team — request a viewing, ask a question or start a conversation about luxury real estate.",
};

const channels = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: [site.address],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: [site.phone],
    href: `tel:${site.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: [site.email],
    href: `mailto:${site.email}`,
  },
  {
    icon: Clock,
    title: "Office Hours",
    lines: [site.hours, "Sundays & public holidays: closed"],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Let's start the"
        accent="conversation"
        description="Whether you're buying, selling, leasing or simply exploring — our team would love to hear from you."
        breadcrumb="Contact"
      />

      {/* Contact grid */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1fr_420px]">
            {/* Form */}
            <Reveal>
              <ContactForm />
            </Reveal>

            {/* Info */}
            <div>
              <Reveal>
                <p className="eyebrow eyebrow-line">Contact Details</p>
                <h2 className="mt-5 font-display text-3xl font-medium text-ink sm:text-4xl">
                  We&apos;re here to <em className="italic text-gold">help</em>
                </h2>
              </Reveal>

              <div className="mt-10 space-y-4">
                {channels.map((channel, i) => (
                  <Reveal key={channel.title} delay={Math.min(i * 0.07, 0.3)}>
                    <a
                      href={channel.href}
                      className={
                        channel.href
                          ? "group block rounded-sm border border-line bg-white p-6 transition-all duration-300 hover:border-gold/60 hover:shadow-[0_16px_40px_-20px_rgba(12,14,12,0.25)]"
                          : "block rounded-sm border border-line bg-white p-6"
                      }
                    >
                      <div className="flex items-start gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-primary text-gold-light">
                          <channel.icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-ink">
                            {channel.title}
                          </h3>
                          {channel.lines.map((line) => (
                            <p
                              key={line}
                              className="mt-1 text-sm text-muted transition-colors group-hover:text-ink"
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.25}>
                <div className="mt-8 rounded-sm bg-primary p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
                    Follow Along
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    Placeholder social profiles — connect with us on your
                    favourite platform.
                  </p>
                  <div className="mt-5">
                    <SocialIcons links={site.social} />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="pb-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-lg border border-line">
              {/* PLACEHOLDER MAP — replace `mapEmbedUrl` in /data/site.ts */}
              <iframe
                src={site.mapEmbedUrl}
                title={`${site.name} location map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[420px] w-full grayscale-[35%]"
              />
              <div className="pointer-events-none absolute left-5 top-5 rounded-sm bg-ink/90 px-5 py-4 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Find Us
                </p>
                <p className="mt-1 text-sm text-white/80">{site.address}</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

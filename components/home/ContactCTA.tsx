import { ArrowRight, PhoneCall } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-primary-deep py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(800px circle at 80% 10%, rgba(198,161,91,0.16), transparent 60%), radial-gradient(600px circle at 5% 100%, rgba(198,161,91,0.1), transparent 55%)",
        }}
      />
      <Container className="relative text-center">
        <Reveal>
          <p className="eyebrow eyebrow-line justify-center text-gold-light">
            Begin Your Journey
          </p>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl">
            Find the address that tells{" "}
            <em className="italic text-gold">your story.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70">
            Book a private viewing or speak with an advisor today. Your perfect
            property is closer than you think.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" size="lg">
              Book an Inspection
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href={`tel:${site.phone.replace(/\s+/g, "")}`}
              size="lg"
              variant="outlineLight"
            >
              <PhoneCall className="h-4 w-4" />
              {site.phone}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  breadcrumb: string;
}

export default function PageHeader({
  eyebrow,
  title,
  accent,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-primary-deep pb-24 pt-40 sm:pb-28 sm:pt-48">
      {/* Subtle grain / glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px circle at 85% 20%, rgba(198,161,91,0.14), transparent 60%), radial-gradient(500px circle at 10% 90%, rgba(198,161,91,0.08), transparent 55%)",
        }}
      />
      <Container className="relative">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
            <Link
              href="/"
              className="uppercase tracking-[0.22em] text-white/50 transition-colors hover:text-gold"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold" />
            <span className="uppercase tracking-[0.22em] text-gold">
              {breadcrumb}
            </span>
          </nav>

          <p className="eyebrow eyebrow-line mt-10 text-gold-light">{eyebrow}</p>

          <h1 className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {title}
            {accent && (
              <>
                {" "}
                <em className="font-display italic text-gold">{accent}</em>
              </>
            )}
          </h1>

          {description && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}

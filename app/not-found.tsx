import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { site } from "@/data/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-primary-deep py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(700px circle at 80% 20%, rgba(198,161,91,0.14), transparent 60%)",
        }}
      />
      <Container className="relative text-center">
        <p className="font-display text-[7rem] font-semibold leading-none text-gold/20 sm:text-[10rem]">
          404
        </p>
        <h1 className="mx-auto -mt-6 max-w-2xl font-display text-4xl font-medium tracking-tight text-white sm:text-6xl">
          This address doesn&apos;t <em className="italic text-gold">exist</em>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/65">
          The page you&apos;re looking for has moved or was never built. Let&apos;s
          get you back to somewhere beautiful.
        </p>
        <Link
          href="/properties"
          className="group mt-10 inline-flex items-center gap-2.5 rounded-sm bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-light"
        >
          Browse Properties
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <p className="mt-6 text-xs text-white/40">
          © {new Date().getFullYear()} {site.legalName}
        </p>
      </Container>
    </section>
  );
}

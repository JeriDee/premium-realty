"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ChevronDown, PlayCircle } from "lucide-react";
import Button from "@/components/ui/Button";

const heroImage =
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2400&q=80";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Luxury waterfront residence at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-40 sm:px-8 sm:pb-32">
        <motion.p
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="eyebrow eyebrow-line text-gold-light"
        >
          Luxury Real Estate in Nigeria
        </motion.p>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 max-w-5xl font-display text-5xl font-medium leading-[1.04] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]"
        >
          Discover a life in
          <br />
          <em className="italic text-gold">extraordinary</em> places.
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
        >
          From Ikoyi to Banana Island, Maitama to Lekki — we curate the most
          exceptional residences and investment opportunities across Nigeria&apos;s
          finest addresses.
        </motion.p>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button href="/properties" size="lg">
            Explore Properties
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/about" size="lg" variant="outlineLight">
            <PlayCircle className="h-4 w-4" />
            Our Story
          </Button>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-0 right-6 hidden items-center gap-3 text-white/50 sm:flex lg:right-12"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="block"
        >
          <ChevronDown className="h-5 w-5 text-gold" />
        </motion.span>
      </motion.div>
    </section>
  );
}

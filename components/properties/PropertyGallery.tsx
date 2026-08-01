"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export default function PropertyGallery({
  images,
  title,
}: PropertyGalleryProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const go = (next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex((next + images.length) % images.length);
  };

  const select = (i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  };

  const current = images[index];

  return (
    <div>
      {/* Main image */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-ink sm:aspect-[16/9]">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60, scale: 1.02 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -60, scale: 1.02 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={current}
              alt={`${title} — photo ${index + 1}`}
              fill
              priority={index === 0}
              sizes="(max-width: 1280px) 100vw, 90vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />

        {/* Arrows */}
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous photo"
          className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-ink/40 text-white backdrop-blur-sm transition-colors hover:bg-gold hover:text-ink"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next photo"
          className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-ink/40 text-white backdrop-blur-sm transition-colors hover:bg-gold hover:text-ink"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Counter */}
        <span className="absolute bottom-4 right-4 rounded-sm bg-ink/60 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          {index + 1} / {images.length}
        </span>
      </div>

      {/* Thumbnails */}
      <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6">
        {images.map((image, i) => (
          <button
            key={image + i}
            type="button"
            onClick={() => select(i)}
            aria-label={`View photo ${i + 1}`}
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-sm border-2 transition-all duration-300",
              i === index
                ? "border-gold"
                : "border-transparent opacity-60 hover:opacity-100"
            )}
          >
            <Image
              src={image}
              alt={`${title} thumbnail ${i + 1}`}
              fill
              sizes="(max-width: 768px) 25vw, 12vw"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

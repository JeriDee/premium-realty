"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Property, PropertyStatus } from "@/data/properties";
import PropertyCard from "@/components/properties/PropertyCard";

interface PriceOption {
  label: string;
  min: number;
  max: number;
}

const priceOptions: PriceOption[] = [
  { label: "Any Price", min: 0, max: Infinity },
  { label: "Under ₦250M", min: 0, max: 250_000_000 },
  { label: "₦250M – ₦500M", min: 250_000_000, max: 500_000_000 },
  { label: "₦500M – ₦1B", min: 500_000_000, max: 1_000_000_000 },
  { label: "Over ₦1B", min: 1_000_000_000, max: Infinity },
];

const bedroomOptions = ["Any", 1, 2, 3, 4, 5, 6];

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Newest", value: "newest" },
] as const;

type SortValue = (typeof sortOptions)[number]["value"];

interface FiltersState {
  query: string;
  type: string;
  bedrooms: number;
  location: string;
  priceIndex: number;
  status: PropertyStatus | "Any";
  sort: SortValue;
}

const initialFilters: FiltersState = {
  query: "",
  type: "All",
  bedrooms: 0,
  location: "All",
  priceIndex: 0,
  status: "Any",
  sort: "featured",
};

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function PropertyFilters({
  properties,
}: {
  properties: Property[];
}) {
  const [filters, setFilters] = useState<FiltersState>(initialFilters);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const locations = useMemo(
    () => Array.from(new Set(properties.map((p) => p.location))).sort(),
    [properties]
  );
  const types = useMemo(
    () => Array.from(new Set(properties.map((p) => p.type))).sort(),
    [properties]
  );

  const set = <K extends keyof FiltersState>(key: K, value: FiltersState[K]) =>
    setFilters((f) => ({ ...f, [key]: value }));

  const filtered = useMemo(() => {
    const price = priceOptions[filters.priceIndex];
    const result = properties.filter((p) => {
      if (
        filters.query &&
        !`${p.title} ${p.location} ${p.city} ${p.type}`
          .toLowerCase()
          .includes(filters.query.toLowerCase())
      )
        return false;
      if (filters.type !== "All" && p.type !== filters.type) return false;
      if (filters.bedrooms !== 0 && p.bedrooms < filters.bedrooms) return false;
      if (filters.location !== "All" && p.location !== filters.location)
        return false;
      if (filters.status !== "Any" && p.status !== filters.status) return false;
      if (p.price < price.min || p.price > price.max) return false;
      return true;
    });

    switch (filters.sort) {
      case "price-asc":
        return result.sort((a, b) => a.price - b.price);
      case "price-desc":
        return result.sort((a, b) => b.price - a.price);
      case "newest":
        return result.sort((a, b) => b.yearBuilt - a.yearBuilt);
      default:
        return result.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    }
  }, [properties, filters]);

  const hasActiveFilters =
    filters.query !== "" ||
    filters.type !== "All" ||
    filters.bedrooms !== 0 ||
    filters.location !== "All" ||
    filters.priceIndex !== 0 ||
    filters.status !== "Any";

  const reset = () => setFilters(initialFilters);

  return (
    <div>
      {/* Filter bar */}
      <div className="rounded-lg border border-line bg-cream p-5 sm:p-6 card-shadow">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <label className="block">
            <span className="field-label">Search</span>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) => set("query", e.target.value)}
                placeholder="Search by name, area or type…"
                className="field pl-10"
              />
            </div>
          </label>

          <Select
            label="Property Type"
            value={filters.type}
            onChange={(v) => set("type", v)}
            options={[
              { label: "All Types", value: "All" },
              ...types.map((t) => ({ label: t, value: t })),
            ]}
          />

          <Select
            label="Bedrooms"
            value={String(filters.bedrooms)}
            onChange={(v) => set("bedrooms", Number(v))}
            options={bedroomOptions.map((b) => ({
              label: b === 0 ? "Any" : `${b}+`,
              value: String(b),
            }))}
          />

          <Select
            label="Location"
            value={filters.location}
            onChange={(v) => set("location", v)}
            options={[
              { label: "All Locations", value: "All" },
              ...locations.map((l) => ({ label: l, value: l })),
            ]}
          />

          <Select
            label="Price Range"
            value={String(filters.priceIndex)}
            onChange={(v) => set("priceIndex", Number(v))}
            options={priceOptions.map((o, i) => ({
              label: o.label,
              value: String(i),
            }))}
          />
        </div>

        {/* Advanced row: status + sort */}
        <AnimatePresence initial={false}>
          {showAdvanced && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
                <div className="flex flex-wrap items-end gap-4">
                  <div>
                    <span className="field-label">Listing Status</span>
                    <div className="flex flex-wrap gap-2">
                      {(["Any", "For Sale", "For Rent"] as const).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => set("status", s)}
                          className={cn(
                            "rounded-sm border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
                            filters.status === s
                              ? "border-gold bg-gold text-ink"
                              : "border-ink/15 bg-white text-muted hover:border-ink/40"
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <Select
                  label="Sort by"
                  value={filters.sort}
                  onChange={(v) => set("sort", v as SortValue)}
                  options={sortOptions.map((o) => ({
                    label: o.label,
                    value: o.value,
                  }))}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toolbar footer */}
        <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
          <button
            type="button"
            onClick={() => setShowAdvanced((v) => !v)}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-primary"
          >
            <SlidersHorizontal className="h-4 w-4" />
            {showAdvanced ? "Hide options" : "More options"}
          </button>

          <div className="flex items-center gap-4">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={reset}
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark transition-colors hover:text-gold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              {filtered.length} {filtered.length === 1 ? "property" : "properties"}
            </p>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center justify-center rounded-lg border border-dashed border-line py-24 text-center">
          <X className="h-8 w-8 text-gold" />
          <h3 className="mt-4 font-display text-2xl text-ink">
            No properties match your filters
          </h3>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Try widening your search, or clear the filters to browse the full
            portfolio.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-sm bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-light"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Check,
  ArrowRight,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { site } from "@/data/site";
import { properties } from "@/data/properties";
import SocialIcons from "@/components/SocialIcons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const quickLinks = [...site.nav];

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // PLACEHOLDER: connect to your newsletter service (Mailchimp, etc.)
    setSubscribed(true);
  };

  return (
    <footer className="bg-primary-deep text-white">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-[4px] bg-gold font-display text-xl font-bold text-ink">
                {site.brandMark}
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold tracking-wide">
                  {site.shortName}
                </span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.42em] text-gold">
                  {site.tagline}
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              {site.description}
            </p>
            <div className="mt-8 flex items-center gap-3">
              <SocialIcons
                links={site.social}
                className="text-white/70 hover:text-gold"
              />
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Explore
            </h3>
            <ul className="mt-6 space-y-3.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-gold/70 transition-transform duration-300 group-hover:translate-x-1" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured locations */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Destinations
            </h3>
            <ul className="mt-6 space-y-3.5">
              {properties.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/properties/${p.slug}`}
                    className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-gold/70 transition-transform duration-300 group-hover:translate-x-1" />
                    {p.location}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Get in Touch
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {site.address}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:${site.phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                {site.hours}
              </li>
            </ul>

            <form onSubmit={onSubscribe} className="mt-8">
              <label
                htmlFor="newsletter-email"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50"
              >
                Join our list
              </label>
              {subscribed ? (
                <p className="mt-3 flex items-center gap-2 text-sm text-gold">
                  <Check className="h-4 w-4" /> Thank you for subscribing.
                </p>
              ) : (
                <div className="mt-3 flex overflow-hidden rounded-sm border border-white/15">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="grid w-14 shrink-0 place-items-center bg-gold text-ink transition-colors hover:bg-gold-light"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Crafted with care · {site.tagline}
          </p>
        </Container>
      </div>
    </footer>
  );
}

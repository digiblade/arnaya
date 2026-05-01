"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

import { heroContent } from "@/data/site-content";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 420], [0, 70]);

  return (
    <section id="home" className="relative overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="/images/gallery/5.jpeg"
          alt="Children learning in a nature-inspired community setting"
          fill
          priority
          sizes="100vw"
          className="object-cover blur-[2px] saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest-900/88 via-forest-800/80 to-brand-800/55" />
      </motion.div>
      <div className="pointer-events-none absolute -left-12 top-16 h-28 w-28 rounded-full bg-leaf-600/35 blur-2xl" />
      <div className="pointer-events-none absolute right-8 top-32 h-36 w-36 rounded-full bg-emerald-300/20 blur-3xl" />
      <motion.div
        aria-hidden="true"
        className="leaf-glow pointer-events-none absolute right-[12%] top-28 text-emerald-100/40"
        animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 5.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 40 40" className="size-10 fill-current">
          <path d="M34.8 6.2C21.8 7.4 12.4 15.4 9.7 28.8c9.9 2.7 20.6-1.8 25.1-11.2 1.8-3.7 2.3-7.6 0-11.4Z" />
        </svg>
      </motion.div>

      <Container className="relative py-28 sm:py-36 lg:py-44">
        <Reveal>
          <div className="max-w-3xl space-y-7 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-100">
              Registered Public Charitable Foundation
            </p>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {heroContent.title}
            </h1>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-emerald-50/95 sm:text-xl">
              {heroContent.tagline}
            </p>
            <p className="max-w-xl text-sm uppercase tracking-[0.1em] text-emerald-100/90">
              Rooted in compassion. Growing education, health, and dignity village by village.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#donate"
                className="inline-flex items-center justify-center rounded-full bg-accent-500 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
              >
                Donate Now
              </Link>
              <Link
                href="#about"
                className="inline-flex items-center justify-center rounded-full border border-emerald-100/70 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
              >
                Learn More
              </Link>
            </div>
          </div>
        </Reveal>
        <motion.a
          href="#about"
          className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-100/90 sm:inline-flex"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        >
          Scroll to Explore
          <span className="inline-block h-6 w-3 rounded-full border border-emerald-100/70 p-0.5">
            <span className="block h-1.5 w-1.5 rounded-full bg-emerald-100" />
          </span>
        </motion.a>
      </Container>
    </section>
  );
}

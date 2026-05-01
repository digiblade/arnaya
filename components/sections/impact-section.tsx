"use client";

import { impactStats } from "@/data/site-content";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";

export function ImpactSection() {
  return (
    <SectionWrapper id="impact" className="forest-deep forest-texture">
      <SectionHeader
        eyebrow="Our Impact"
        title="Trusted outcomes from consistent grassroots engagement"
        description="Every number reflects a family reached, a child supported, or a village moving forward."
        tone="light"
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {impactStats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.06}>
            <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-white/12 to-white/5 p-6 backdrop-blur-sm">
              <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-emerald-100/85">
                <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                  <path d="M20.8 3.8c-8.7.8-15 6.3-16.8 14.9 6.6 2 13.9-1.1 16.8-7.2 1.2-2.5 1.5-5.1 0-7.7Z" />
                </svg>
                Measured Growth
              </span>
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
              />
              <p className="mt-2 text-sm font-medium uppercase tracking-[0.1em] text-emerald-100">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}

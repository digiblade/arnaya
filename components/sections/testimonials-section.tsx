"use client";

import { useMemo, useState } from "react";

import { testimonials } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const activeTestimonial = useMemo(() => testimonials[active], [active]);

  return (
    <SectionWrapper id="testimonials" className="forest-surface forest-pattern-soft section-fade-top">
      <SectionHeader
        eyebrow="Voices"
        title="What community members say about our work"
        align="center"
      />

      <Reveal>
        <div className="mx-auto max-w-4xl rounded-2xl border border-emerald-100 bg-gradient-to-b from-white to-emerald-50/30 p-8 text-center shadow-sm sm:p-10">
          <p className="text-xl leading-relaxed text-slate-800 sm:text-2xl">“{activeTestimonial.quote}”</p>
          <p className="mt-6 text-lg font-semibold text-forest-900">{activeTestimonial.author}</p>
          <p className="text-sm text-slate-500">{activeTestimonial.role}</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            {testimonials.map((item, index) => {
              const isActive = index === active;
              return (
                <button
                  key={item.author}
                  type="button"
                  aria-label={`Show testimonial ${index + 1}`}
                  onClick={() => setActive(index)}
                  className={`h-2.5 rounded-full transition ${isActive ? "w-8 bg-leaf-600" : "w-2.5 bg-slate-300"}`}
                />
              );
            })}
          </div>
        </div>
      </Reveal>
    </SectionWrapper>
  );
}

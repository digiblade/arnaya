import Image from "next/image";

import { aboutContent, orgProfile } from "@/data/site-content";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Reveal } from "@/components/ui/reveal";

export function AboutSection() {
  return (
    <SectionWrapper id="about" className="forest-surface forest-texture forest-pattern-soft">
      <SectionHeader
        eyebrow="Who We Are"
        title="Building long-term change with communities, not for communities"
        description={aboutContent.intro}
      />

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-emerald-100/80 bg-white/90 p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-leaf-600">Legal Status</p>
          <p className="mt-2 text-sm font-medium text-forest-900">{orgProfile.legalStatus}</p>
          <p className="mt-1 text-sm text-slate-800">{orgProfile.registration}</p>
        </div>
        <div className="rounded-2xl border border-emerald-100/80 bg-white/90 p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-leaf-600">CIN</p>
          <p className="mt-2 text-sm font-medium text-forest-900">{orgProfile.cin}</p>
          <p className="mt-1 text-sm text-slate-800">{orgProfile.incorporationDate}</p>
        </div>
        <div className="rounded-2xl border border-emerald-100/80 bg-white/90 p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-leaf-600">Registered Office</p>
          <p className="mt-2 text-sm font-medium text-forest-900">{orgProfile.registeredOffice}</p>
          <p className="mt-1 text-sm text-slate-800">{orgProfile.registeredState}</p>
        </div>
        <div className="rounded-2xl border border-emerald-100/80 bg-white/90 p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-leaf-600">Primary Focus</p>
          <p className="mt-2 text-sm font-medium text-forest-900">{orgProfile.primaryFocus[0]}</p>
          <p className="mt-1 text-sm text-slate-800">Education, sustainability, and community upliftment</p>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="space-y-6 rounded-2xl border border-emerald-100/80 bg-white/90 p-7 shadow-sm sm:p-8">
            <div>
              <h3 className="text-xl font-semibold text-forest-900">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-slate-800">{aboutContent.vision}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-forest-900">Our Mission</h3>
              <p className="mt-3 leading-relaxed text-slate-800">{aboutContent.mission}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="relative overflow-hidden rounded-2xl border border-emerald-100 shadow-sm">
            <Image
              src="/images/about-ngo.svg"
              alt="Community volunteers teaching children"
              width={900}
              height={700}
              className="h-auto w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/20 via-transparent to-transparent" />
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}

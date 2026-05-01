import Image from "next/image";

import { programs } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import {
  EducationIcon,
  EnvironmentIcon,
  HealthIcon,
  LivelihoodIcon,
} from "@/components/ui/icons";

const iconMap = {
  education: EducationIcon,
  health: HealthIcon,
  livelihood: LivelihoodIcon,
  environment: EnvironmentIcon,
};

export function ProgramsSection() {
  return (
    <SectionWrapper id="programs" className="forest-surface forest-pattern-soft section-fade-top">
      <SectionHeader
        eyebrow="What We Do"
        title="Programs designed for measurable, sustained community impact"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {programs.map((program, index) => {
          const ProgramIcon = iconMap[program.icon];
          return (
            <Reveal key={program.title} delay={index * 0.05}>
              <article className="group h-full overflow-hidden rounded-2xl border border-emerald-100/70 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <Image
                  src={program.image}
                  alt={program.title}
                  width={720}
                  height={420}
                  className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
                <div className="space-y-3 bg-gradient-to-b from-white to-emerald-50/35 p-6">
                  <div className="inline-flex rounded-full bg-emerald-100/70 p-2 text-leaf-600">
                    <ProgramIcon className="size-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-forest-900">{program.title}</h3>
                  <p className="leading-relaxed text-slate-800">{program.description}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}

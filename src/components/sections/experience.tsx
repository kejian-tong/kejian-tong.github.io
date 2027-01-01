"use client";

import { experiences } from "@/content/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeInView } from "@/components/ui/fade-in-view";

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24">
      <FadeInView>
        <SectionHeading eyebrow="Experience" title="Where I've worked" />
      </FadeInView>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {experiences.map((exp, index) => (
          <li key={exp.id}>
            <FadeInView delay={index * 0.1} className="h-full rounded-2xl border border-line/10 bg-panel/30 p-5">
              <p className="text-base font-semibold text-ink">
                {exp.organization}
              </p>
              <p className="mt-1 text-sm text-ink/70">{exp.title}</p>
              {[exp.period, exp.location].filter(Boolean).length > 0 && (
                <p className="mt-1 text-xs text-ink/70">{[exp.period, exp.location].filter(Boolean).join(" · ")}</p>
              )}
              {exp.bullets?.length ? (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/70">
                  {exp.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              ) : null}
            </FadeInView>
          </li>
        ))}
      </ul>
    </section>
  );
}

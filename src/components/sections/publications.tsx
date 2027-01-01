"use client";

import { getSocialLink } from "@/config/site";
import { publications } from "@/content/publications";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeInView } from "@/components/ui/fade-in-view";
import { motion } from "framer-motion";

const Publications = () => {
  return (
    <section id="publications" className="scroll-mt-24">
      <FadeInView>
        <SectionHeading
          eyebrow="Publications"
          title="Research & Papers"
          description="Selected peer-reviewed papers and preprints."
        />
      </FadeInView>

      <div className="mt-4 flex justify-end">
        <a
          href={getSocialLink("Google Scholar")?.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line/10 bg-ink/5 px-4 py-2 text-sm font-medium text-ink/90 transition hover:bg-ink/10"
        >
          See all publications on Google Scholar
        </a>
      </div>

      <div className="mt-8 grid gap-6">
        {publications.map((paper, index) => (
          <FadeInView key={paper.href} delay={index * 0.06}>
            <motion.article data-motion=""
              whileHover={{ scale: 1.03, y: -4 }}
              className="group relative overflow-hidden rounded-3xl border border-line/10 bg-panel/30 transition-shadow hover:shadow-xl hover:shadow-blue-500/20"
            >
              <div className="space-y-3 p-6">
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    <a
                      href={paper.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-ink underline-offset-4 hover:underline"
                    >
                      {paper.title}
                    </a>
                  </h3>
                </div>

                <p className="text-sm text-ink/70">{paper.authors}</p>
                <p className="text-sm text-ink/60 italic">
                  {paper.publication}, {paper.year}
                </p>
              </div>
            </motion.article>
          </FadeInView>
        ))}
      </div>
    </section>
  );
};

export default Publications;

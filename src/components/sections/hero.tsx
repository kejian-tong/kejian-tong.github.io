"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { personalData } from "@/content/personal";
import { contactsData } from "@/content/contacts";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Stat } from "@/domain/content";

const stats: Stat[] = [
  {
    label: "Core Focus",
    value: "Distributed systems",
    helper: "Event-driven, resilient services",
  },
  {
    label: "Toolbox",
    value: "Java · TypeScript · Python · Cloud",
    helper: "Docker · Kubernetes · Microservices",
  },
  {
    label: "Community",
    value: "Mentor & collaborator",
    helper: "Always shipping with teammates",
  },
];

const heroVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 * i, duration: 0.6, ease: "easeOut" },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-line/10 bg-gradient-to-br from-ink/10 via-ink/5 to-transparent px-6 py-16 shadow-2xl shadow-blue-500/10 backdrop-blur-md sm:px-10">
      {/* Animated background with floating gradients */}
      <AnimatedBackground />

      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div data-motion=""
          className="space-y-8"
          initial="hidden"
          animate="visible"
          variants={heroVariants}
        >
          <motion.span data-motion=""
            className="inline-flex items-center gap-2 rounded-full border border-line/10 bg-ink/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-ink/70"
            variants={heroVariants}
          >
            Hello, I’m {personalData.name}
          </motion.span>
          <motion.h1 data-motion=""
            className="text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-[3.3rem] lg:leading-[1.1]"
            variants={heroVariants}
          >
            Software engineer crafting scalable services and memorable product
            experiences.
          </motion.h1>
          <motion.p
            className="mt-4 text-base text-ink/80"
            variants={heroVariants}
          >
            Software Engineer and AI Researcher focused on AI/ML, NLP, and large
            language models.
          </motion.p>
          <motion.p
            className="max-w-xl text-base text-ink/70 sm:text-lg"
            variants={heroVariants}
          >
            {personalData.summary}
          </motion.p>
          <motion.div data-motion=""
            className="flex flex-wrap items-center gap-3"
            variants={heroVariants}
          >
            <Link
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-action px-6 py-3 text-sm font-semibold text-action-foreground transition hover:bg-action/90"
            >
              Explore projects
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href={`mailto:${contactsData.email}`}
              className="rounded-full border border-line/30 px-6 py-3 text-sm font-semibold text-ink transition hover:border-line hover:bg-ink/10"
            >
              Start a conversation
            </Link>
            {personalData.resumeUrl && (
              <a href={personalData.resumeUrl} className="rounded-full border border-line/30 px-6 py-3 text-sm font-semibold text-ink hover:underline">
                View resume
              </a>
            )}
          </motion.div>
          <motion.ul data-motion=""
            className="grid gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={heroVariants}
          >
            {stats.map((stat, index) => (
              <motion.li data-motion=""
                key={stat.label}
                custom={index + 2}
                initial="hidden"
                animate="visible"
                variants={heroVariants}
                className="rounded-2xl border border-line/10 bg-panel/30 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-ink/70">
                  {stat.label}
                </p>
                <p className="mt-2 text-lg font-semibold text-ink">
                  {stat.value}
                </p>
                {stat.helper ? (
                  <p className="mt-1 text-sm text-ink/60">{stat.helper}</p>
                ) : null}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div data-motion=""
          className="relative flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="w-full max-w-xs overflow-hidden rounded-[2rem] border border-line/10 bg-panel/60 shadow-2xl shadow-blue-500/10">
            <div className="relative h-64">
              <Image
                src={personalData.profileImage}
                alt={`Portrait of ${personalData.name}`}
                fill
                sizes="320px"
                priority
                className="object-cover object-[50%_25%]"
              />
            </div>
            <div className="border-t border-line/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/70">
                Highlights
              </p>
              <ul className="mt-2 space-y-1 text-sm text-ink/80">
                {personalData.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span className="mt-[6px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

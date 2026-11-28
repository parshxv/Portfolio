"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeader } from "./About";

const experiences = [
  {
    role: "Product Management Intern",
    company: "Innovative Techplus",
    period: "Jun 2026 — Sep 2026",
    location: "New Delhi",
    type: "Product",
    bullets: [
      "Acquired and onboarded a client for an email automation solution, translating business needs into project requirements",
      "Gathered client requirements and coordinated cross-functional teams to align solution scope with business objectives",
      "Developed BRDs, FRDs, and proposals to define functional requirements, solution scope, and deliverables",
      "Monitored project milestones and dependencies, coordinating stakeholders to support timely solution delivery",
      "Contributed to an event-driven email automation solution enabling real-time email capture and metadata mapping",
    ],
  },
  {
    role: "AI & ML Intern",
    company: "Grant Thornton Bharat LLP",
    period: "Jun 2025 — Aug 2025",
    location: "Gurugram",
    type: "Engineering",
    bullets: [
      "Implemented a PDF-to-Excel data extraction and mapping solution for automated reporting",
      "Extracted and transformed data from system-generated PDF documents into structured reports",
      "Supported automation initiatives to reduce manual data processing and improve reporting accuracy",
      "Delivered automation that significantly reduced manual effort, minimized errors, and sped up delivery time",
    ],
  },
];

const education = [
  {
    school: "Vivekananda Institute of Professional Studies (GGSIPU)",
    degree: "B.Tech — Artificial Intelligence & Machine Learning · 9.32 CGPA",
    period: "2023 — 2027",
  },
  {
    school: "G D Goenka Public School",
    degree: "Senior Secondary (CBSE) — 84.4% · Secondary (CBSE) — 94.2%",
    period: "2012 — 2023",
  },
];

function ScrollDot({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

  return (
    <>
      {/* Static timeline line */}
      <div className="timeline-line" />

      {/* Animated glowing dot - mobile */}
      <motion.div
        className="md:hidden absolute left-[14px] z-20 pointer-events-none"
        style={{ top: y }}
      >
        <motion.div style={{ opacity }}>
          <div className="w-5 h-5 rounded-full bg-[var(--color-accent)] shadow-[0_0_16px_rgba(0,212,255,0.6)]" />
          <div className="absolute inset-0 w-5 h-5 rounded-full bg-[var(--color-accent)] animate-ping opacity-30" />
        </motion.div>
      </motion.div>

      {/* Animated glowing dot - desktop */}
      <motion.div
        className="hidden md:block absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none"
        style={{ top: y }}
      >
        <motion.div style={{ opacity }}>
          <div className="w-5 h-5 rounded-full bg-[var(--color-accent)] shadow-[0_0_16px_rgba(0,212,255,0.6)]" />
          <div className="absolute inset-0 w-5 h-5 rounded-full bg-[var(--color-accent)] animate-ping opacity-30" />
        </motion.div>
      </motion.div>
    </>
  );
}

function TimelineCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isLeft = index % 2 === 0;

  return (
    <div className="relative md:grid md:grid-cols-2 md:gap-12">
      {/* Static small dots at card positions */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-2 z-10">
        <div className="w-3 h-3 rounded-full bg-[var(--color-accent)] ring-4 ring-[var(--color-bg)] opacity-40" />
      </div>
      <div className="flex md:hidden absolute left-[18px] top-2 z-10">
        <div className="w-3 h-3 rounded-full bg-[var(--color-accent)] ring-4 ring-[var(--color-bg)] opacity-40" />
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`card-glass rounded-2xl p-6 ml-12 md:ml-0 ${
          isLeft ? "md:col-start-1" : "md:col-start-2"
        }`}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className={`inline-block px-2.5 py-0.5 text-[10px] font-mono tracking-widest uppercase rounded-full border mb-2 ${
              exp.type === "Product"
                ? "border-[rgba(245,158,11,0.3)] text-[var(--color-warm)]"
                : "border-[var(--color-accent-border)] text-[var(--color-accent)]"
            }`}>
              {exp.type}
            </span>
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
              {exp.role}
            </h3>
            <p className="text-sm text-[var(--color-accent-dim)] font-medium">
              {exp.company}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-[var(--color-text-muted)] font-mono mb-4">
          <span>{exp.period}</span>
          <span className="w-1 h-1 rounded-full bg-[var(--color-text-muted)]" />
          <span>{exp.location}</span>
        </div>

        <ul className="space-y-2">
          {exp.bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm text-[var(--color-text-secondary)] leading-relaxed"
            >
              <span className="text-[var(--color-accent)] mt-1.5 shrink-0">
                <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 8 8">
                  <rect width="8" height="8" rx="1" />
                </svg>
              </span>
              {bullet}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const eduRef = useRef(null);
  const eduInView = useInView(eduRef, { once: true, margin: "-80px" });
  const timelineRef = useRef<HTMLDivElement>(null);

  return (
    <section id="journey" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader tag="02 / Journey" title="Career Timeline" />

        <div ref={timelineRef} className="relative space-y-12">
          <ScrollDot containerRef={timelineRef} />
          {experiences.map((exp, i) => (
            <TimelineCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>

        <div className="mt-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[var(--color-accent)] mb-8">
            Education
          </p>
          <div ref={eduRef} className="grid sm:grid-cols-2 gap-6">
            {education.map((edu, i) => (
              <motion.div
                key={edu.school}
                initial={{ opacity: 0, y: 20 }}
                animate={eduInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="card-glass rounded-2xl p-6"
              >
                <p className="text-xs font-mono text-[var(--color-text-muted)] mb-2">
                  {edu.period}
                </p>
                <h4 className="text-base font-semibold text-[var(--color-text-primary)] mb-1">
                  {edu.school}
                </h4>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {edu.degree}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

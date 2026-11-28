"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SectionHeader } from "./About";

const projects = [
  {
    title: "Veena Voice Assistant",
    tag: "Voice AI",
    description: "Voice-to-voice AI assistant for insurance policy renewal using Ollama/Llama 3, achieving <1s response latency and ~90% query correctness with agentic reasoning and RAG.",
    status: "Published",
    link: "https://github.com/parshxv/Voice_Agent",
  },
  {
    title: "Stress Detection System",
    tag: "Deep Learning",
    description: "Real-time stress prediction using LSTM, CNN, GRU, and MLP on HRV data from wearables — achieved 95% accuracy with LSTM and hyperparameter tuning via Random Search and Hyperband.",
    status: "Published",
    link: "https://github.com/parshxv/Stress_Level_Prediction",
  },
  {
    title: "Email Automation Platform",
    tag: "Product",
    description: "Event-driven solution for real-time email capture, local storage, and metadata mapping.",
    status: "Shipped",
    link: null,
  },
  {
    title: "PDF-to-Excel Pipeline",
    tag: "AI/ML",
    description: "Automated data extraction from system-generated PDFs into structured Excel reports.",
    status: "Shipped",
    link: null,
  },
];

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader tag="04 / Work" title="Portfolio" />

        <div ref={ref} className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="card-glass rounded-2xl p-6 group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-block px-2.5 py-0.5 text-[10px] font-mono tracking-widest uppercase rounded-full border border-[var(--color-accent-border)] text-[var(--color-accent)]">
                  {project.tag}
                </span>
                <span className={`text-[10px] font-mono tracking-wider uppercase ${
                  project.status === "Shipped" ? "text-[var(--color-warm)]" : "text-[var(--color-accent-dim)]"
                }`}>
                  {project.status}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-accent)] transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {project.description}
              </p>

              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors duration-300"
                >
                  <span>View Details</span>
                  <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              ) : (
                <div className="mt-5 flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                  <span>View Details</span>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-sm text-[var(--color-text-muted)] mt-12 font-mono"
        >
          More projects coming soon.
        </motion.p>
      </div>
    </section>
  );
}

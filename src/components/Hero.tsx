"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 hero-grid" />

      <div className="blob-glow w-[600px] h-[600px] bg-[var(--color-accent)] top-1/4 -left-48 animate-pulse-glow" />
      <div className="blob-glow w-[400px] h-[400px] bg-[var(--color-accent-secondary)] bottom-1/4 -right-32 animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-sm tracking-[0.3em] uppercase text-[var(--color-accent)] mb-6">
              Product & AI
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
          >
            <span className="block">Parshav</span>
            <span className="block gradient-text">Jain</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-2xl leading-relaxed"
          >
            Building at the intersection of{" "}
            <span className="text-[var(--color-accent)]">product thinking</span> and{" "}
            <span className="text-[var(--color-accent)]">artificial intelligence</span>.
            Turning complex technology into solutions people actually want.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a
              href="#journey"
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[var(--color-accent)] text-[var(--color-bg)] font-medium text-sm rounded-lg hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all duration-300"
            >
              Explore My Journey
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="/resume.pdf"
              download="Parshav_Jain_Resume.pdf"
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-[var(--color-border-hover)] text-sm font-medium rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-border)] transition-all duration-300"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-[var(--color-border-hover)] text-sm font-medium rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-accent-border)] transition-all duration-300"
            >
              Get in Touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-[var(--color-text-muted)] text-xs font-mono tracking-wider uppercase"
          >
            <span>Delhi, India</span>
            <span className="w-1 h-1 rounded-full bg-[var(--color-accent)]" />
            <span>B.Tech AI & ML</span>
            <span className="w-1 h-1 rounded-full bg-[var(--color-accent)]" />
            <span>Class of 2027</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative shrink-0"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px]">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[var(--color-accent)] via-[var(--color-accent-secondary)] to-[var(--color-warm)] opacity-60 blur-md animate-pulse-glow" />
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[var(--color-accent-border)]">
              <Image
                src="/photo.png"
                alt="Parshav Jain"
                fill
                className="object-cover object-[center_15%]"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 border border-[var(--color-text-muted)] rounded-full flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-[var(--color-accent)]"
          />
        </div>
      </motion.div>
    </section>
  );
}

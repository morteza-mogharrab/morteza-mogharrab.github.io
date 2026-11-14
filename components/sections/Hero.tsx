'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLenis } from '@/components/layout/SmoothScroll';

const METRICS = [
  { value: '2 days → 1 hr', label: 'Bid leveling at Entrek' },
  { value: '240×', label: 'Audit speed-up via AI agent' },
  { value: '1,000+', label: 'Daily active users scaled' },
  { value: '4.0 / 4.0', label: 'MSc GPA · Univ. of Alberta' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] },
  }),
};

export function Hero() {
  const lenis = useLenis();

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-14 pb-16 overflow-hidden">
      {/* Decorative backdrop — a quiet blueprint grid with a single light
          source behind the headline. Purely visual, no interaction. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[520px] rounded-full opacity-[0.14] blur-[110px]"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-4xl mx-auto px-6 w-full">
        {/* Tagline */}
        <motion.p
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-mono text-xs tracking-widest uppercase text-[var(--text-tertiary)] mb-8"
        >
          // Software Architect · AI Systems · Industrial Applications · Calgary, AB
        </motion.p>

        {/* Name */}
        <motion.h1
          custom={0.1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-5xl md:text-7xl font-semibold tracking-tight leading-none mb-6"
        >
          <span className="text-[var(--text-primary)]">Morteza</span>
          <br />
          <span className="text-[var(--text-secondary)]">Mogharrab</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={0.2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-lg md:text-xl text-[var(--text-secondary)] max-w-xl leading-relaxed mb-10"
        >
          I build AI systems that turn messy operational work into production software for
          Alberta&apos;s industrial sector — from an engineering firm&apos;s platform that turns
          days of bid leveling and report drafting into hours, to agents that complete
          compliance audits in under 30 seconds.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={0.3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-wrap items-center gap-3 mb-16"
        >
          <Link
            href="#projects"
            scroll={false}
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('projects');
              if (!el) return;
              if (lenis) {
                lenis.scrollTo(el, { offset: -56, duration: 1.2 });
              } else {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--text-primary)] text-[var(--bg-primary)] text-sm font-medium rounded-lg hover:bg-[var(--accent)] hover:text-white transition-colors duration-200"
          >
            View My Work
          </Link>
          <a
            href="https://linkedin.com/in/morteza-mogharrab"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--border-default)] text-[var(--text-secondary)] text-sm font-medium rounded-lg hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-all duration-200"
          >
            LinkedIn ↗
          </a>
          <a
            href="/Morteza_Mogharrab_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--border-default)] text-[var(--text-secondary)] text-sm font-medium rounded-lg hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-all duration-200"
          >
            Resume (PDF)
          </a>
          <a
            href="https://github.com/morteza-mogharrab"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors duration-200"
          >
            github.com/morteza-mogharrab
          </a>
        </motion.div>

        {/* Metrics */}
        <motion.div
          custom={0.4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
            >
              <div className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)] tracking-tight whitespace-nowrap">
                {m.value}
              </div>
              <div className="text-xs text-[var(--text-tertiary)] mt-1 leading-tight">
                {m.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

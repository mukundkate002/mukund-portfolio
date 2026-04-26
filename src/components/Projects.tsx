import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { projects } from "../data";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-40 bg-[var(--color-ink-900)]/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="04 — Key Projects"
          title="Architectures and automations that moved the needle."
          description="Security initiatives I designed and delivered that produced measurable improvements in posture, velocity, and compliance."
        />

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 md:p-9 hover:border-cyan-500/30 transition-all"
            >
              {/* Accent glow */}
              <div
                className={`pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br ${p.accent} opacity-15 blur-3xl group-hover:opacity-30 transition-opacity`}
              />

              <div className="relative flex items-center gap-3">
                <Layers className="h-5 w-5 text-cyan-400" />
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400">
                  {p.category}
                </span>
              </div>

              <h3 className="relative mt-5 font-display text-xl md:text-2xl text-white font-semibold leading-tight">
                {p.title}
              </h3>
              <p className="relative mt-3 text-ink-300 leading-relaxed text-sm">
                {p.description}
              </p>

              <ul className="relative mt-4 space-y-2">
                {p.highlights.map((h, hi) => (
                  <li key={hi} className="flex gap-3 text-sm text-ink-200 leading-relaxed">
                    <span className="mt-2 h-1 w-1 rounded-full bg-emerald-400 shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="relative mt-5 inline-flex items-center gap-2 text-sm text-emerald-400 font-medium">
                <span className="h-px w-5 bg-emerald-400" />
                {p.impact}
              </div>

              <div className="relative mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono text-ink-200 border border-white/10 rounded-md px-2 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

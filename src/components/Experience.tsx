import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ChevronDown, ChevronUp, Briefcase } from "lucide-react";
import { experience, experienceGroups } from "../data";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="relative py-28 md:py-40 bg-[var(--color-ink-900)]/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="02 — Experience"
          title="4+ years defending enterprise-grade cloud environments."
        />

        {/* Company header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/[0.04] to-transparent p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-[var(--color-ink-950)] shrink-0">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl md:text-2xl text-white font-semibold">
                  {experience.role}
                </h3>
                <p className="mt-1 text-cyan-300 font-medium">{experience.company}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-ink-300 md:text-right">
              <span className="font-mono text-cyan-400/80">{experience.period}</span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {experience.location}
              </span>
            </div>
          </div>
          <p className="mt-5 text-ink-200 leading-relaxed max-w-4xl">
            {experience.summary}
          </p>
        </motion.div>

        {/* Accordion areas */}
        <div className="mt-8 space-y-3">
          {experienceGroups.map((group, i) => (
            <motion.div
              key={group.area}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.04 }}
              className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden"
            >
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
                  <span className="font-display text-lg md:text-xl text-white font-medium">
                    {group.area}
                  </span>
                </div>
                {expanded === i ? (
                  <ChevronUp className="h-5 w-5 text-cyan-400 shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-ink-400 shrink-0" />
                )}
              </button>

              <AnimatePresence>
                {expanded === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <ul className="px-5 md:px-6 pb-6 space-y-3">
                      {group.highlights.map((h, hi) => (
                        <li
                          key={hi}
                          className="flex gap-3 text-sm text-ink-200 leading-relaxed"
                        >
                          <span className="mt-2 h-1 w-1 rounded-full bg-cyan-400 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { skills } from "../data";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="03 — Security Arsenal"
          title="The tools and frameworks I wield to protect what matters."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((group, i) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="rounded-2xl border border-cyan-500/15 bg-cyan-500/[0.02] p-5 hover:bg-cyan-500/[0.04] hover:border-cyan-500/30 transition-all"
            >
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-400">
                {group.group}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs text-ink-100 border border-white/10 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors rounded-md px-2 py-1"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { ShieldCheck, GraduationCap, Award } from "lucide-react";
import { certifications, education } from "../data";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="05 — Credentials"
          title="Validated expertise. Industry-recognized standards."
          description="Certifications earned through deep study, hands-on practice, and a commitment to staying ahead of the evolving threat landscape."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group relative flex items-start gap-4 rounded-2xl border border-cyan-500/15 bg-cyan-500/[0.02] p-5 hover:bg-cyan-500/[0.05] hover:border-cyan-500/30 transition-all overflow-hidden"
            >
              <div className="card-glow absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative h-11 w-11 rounded-xl bg-gradient-to-br from-cyan-400/20 to-emerald-400/20 border border-cyan-500/20 flex items-center justify-center shrink-0 shield-pulse">
                {cert.icon === "aws" ? (
                  <Award className="h-5 w-5 text-cyan-400" />
                ) : (
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                )}
              </div>
              <div className="relative">
                <p className="text-white font-medium leading-snug">{cert.name}</p>
                <p className="mt-1 text-xs text-ink-400">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-16">
          <h3 className="text-sm font-mono uppercase tracking-[0.22em] text-ink-300 flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-cyan-400" />
            Education
          </h3>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {education.map((e) => (
              <motion.div
                key={e.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
              >
                <p className="text-white font-medium">{e.degree}</p>
                <p className="text-sm text-ink-300 mt-1">{e.school}</p>
                {e.period && (
                  <p className="text-xs text-ink-400 mt-1 font-mono">{e.period}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

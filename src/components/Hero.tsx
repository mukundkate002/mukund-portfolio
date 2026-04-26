import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin, ShieldCheck } from "lucide-react";
import { profile, certifications } from "../data";
import { LinkedinIcon } from "./SocialIcons";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16"
    >
      <div className="aurora" />
      <div aria-hidden className="absolute inset-0 matrix-grid" />

      {/* Scanning line effect */}
      <div className="absolute inset-0 pointer-events-none scan-line" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-10">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.9, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-cyan-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {profile.available
            ? "Open to opportunities"
            : "Currently engaged"}
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1, ease }}
          className="mt-8 font-display text-[13vw] leading-[0.92] sm:text-[9vw] md:text-[7.5vw] lg:text-[6.2rem] xl:text-[7.5rem] font-bold tracking-tight text-white"
        >
          <span className="block">{profile.firstName}</span>
          <span className="block text-gradient">{profile.lastName}</span>
        </motion.h1>

        {/* Terminal-style title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease }}
          className="mt-6 font-mono text-sm md:text-base text-cyan-300/90"
        >
          <span className="text-emerald-400">$</span>{" "}
          <span className="text-ink-300">role</span>
          <span className="text-white"> = </span>
          <span className="text-cyan-300">"Cloud Security Engineer | DevSecOps Specialist"</span>
          <span className="caret text-cyan-400">▌</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease }}
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-7">
            <p className="text-lg md:text-xl leading-relaxed text-ink-200 max-w-2xl">
              <ShieldCheck className="inline h-5 w-5 -mt-1 mr-2 text-cyan-400" />
              {profile.tagline}{" "}
              <span className="text-ink-300">{profile.bio}</span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[var(--color-ink-950)] px-6 py-3 text-sm font-bold transition-transform hover:scale-[1.02]"
              >
                Let's secure your cloud
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-ink-950)] text-cyan-400 transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 hover:border-cyan-400/60 text-white px-6 py-3 text-sm font-medium transition-colors"
              >
                View experience
              </a>
            </div>

            <div className="mt-8 flex items-center gap-5 text-ink-300">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-cyan-400 transition-colors"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="hover:text-cyan-400 transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-ink-300">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </span>
            </div>
          </div>

          {/* Certifications card */}
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="relative max-w-sm rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.03] backdrop-blur-md p-6">
              <div className="absolute -top-3 left-6 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] bg-[var(--color-ink-950)] text-cyan-400 border border-cyan-500/30 rounded font-mono">
                Credentials
              </div>
              <div className="space-y-2.5 mt-2">
                {certifications.slice(0, 4).map((cert) => (
                  <div key={cert.name} className="flex items-start gap-3">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <p className="text-sm text-ink-100 leading-snug">
                      {cert.name}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-px bg-gradient-to-r from-cyan-500/30 via-transparent to-transparent" />
              <p className="mt-4 text-xs text-ink-300">
                +{certifications.length - 4} more certification{certifications.length - 4 !== 1 && "s"} →{" "}
                <a href="#certifications" className="text-cyan-400 hover:underline">
                  View all
                </a>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-16 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-ink-300 hover:text-cyan-400"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" />
          Scroll to explore
        </motion.a>
      </div>
    </section>
  );
}

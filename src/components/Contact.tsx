import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Copy, Check, Mail, Shield, Phone } from "lucide-react";
import { profile } from "../data";
import { LinkedinIcon } from "./SocialIcons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section
      id="contact"
      className="relative py-28 md:py-40 overflow-hidden bg-[var(--color-ink-950)]"
    >
      <div className="aurora opacity-50" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-cyan-400 font-mono"
        >
          <span className="h-px w-8 bg-cyan-400" />
          06 — Get in touch
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white font-bold"
        >
          Ready to strengthen your <br className="hidden md:block" />
          <span className="text-gradient">cloud security posture?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-6 max-w-2xl mx-auto text-ink-300 text-lg"
        >
          Whether you're hiring for a cloud security role, need a DevSecOps pipeline audit,
          or want to discuss Zero Trust architecture — I'd love to connect.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-[var(--color-ink-950)] px-7 py-3.5 text-sm font-bold transition-transform hover:scale-[1.02]"
          >
            <Mail className="h-4 w-4" />
            {profile.email}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 hover:border-cyan-400/60 text-white px-5 py-3.5 text-sm font-medium transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copy email
              </>
            )}
          </button>
        </motion.div>

        {/* Contact details */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-ink-300"
        >
          <a href={`tel:${profile.phone}`} className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
            <Phone className="h-4 w-4" /> {profile.phone}
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
          >
            <LinkedinIcon className="h-4 w-4" /> LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
          >
            <Mail className="h-4 w-4" /> {profile.email}
          </a>
        </motion.div>

        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-14 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-xs text-emerald-400"
        >
          <Shield className="h-4 w-4" />
          AWS Certified Security – Specialty · Microsoft Azure Security Engineer
        </motion.div>
      </div>
    </section>
  );
}

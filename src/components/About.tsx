import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import * as Lucide from "lucide-react";
import { profile, stats, expertise } from "../data";
import SectionHeading from "./SectionHeading";

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.4 });
  const startedRef = useRef(false);
  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    const duration = 1800;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="01 — About"
          title="Security isn't a feature — it's a foundation."
        />

        <div className="mt-16 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-lg leading-relaxed text-ink-200"
          >
            <p>{profile.bio}</p>
            <p className="text-ink-300">{profile.longBio}</p>

            {/* Impact metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-cyan-500/15">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl md:text-5xl font-bold text-white">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ink-400">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Expertise cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 grid sm:grid-cols-2 gap-3"
          >
            {expertise.map((e) => {
              const Icon =
                (Lucide as unknown as Record<string, React.ComponentType<{ className?: string }>>)[
                  e.icon
                ] ?? Lucide.Shield;
              return (
                <div
                  key={e.title}
                  className="group relative rounded-2xl border border-cyan-500/15 bg-cyan-500/[0.02] p-5 hover:bg-cyan-500/[0.05] hover:border-cyan-500/30 transition-all overflow-hidden"
                >
                  <div className="card-glow absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Icon className="h-6 w-6 text-cyan-400" />
                  <h3 className="mt-3 text-white font-medium text-sm">{e.title}</h3>
                  <p className="mt-1.5 text-xs text-ink-300 leading-relaxed">
                    {e.description}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

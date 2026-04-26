const words = [
  "Cloud Security",
  "DevSecOps",
  "Zero Trust",
  "IAM Governance",
  "Kubernetes Hardening",
  "SIEM & SOAR",
  "Threat Detection",
  "Compliance Automation",
  "Infrastructure as Code",
  "Vulnerability Management",
];

export default function Marquee() {
  return (
    <section
      aria-hidden
      className="relative border-y border-cyan-500/10 bg-cyan-500/[0.02] overflow-hidden py-5"
    >
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[...words, ...words, ...words].map((w, i) => (
          <span
            key={i}
            className="font-display text-2xl md:text-3xl text-ink-400/70 font-medium"
          >
            {w}
            <span className="mx-10 text-cyan-500/60">◆</span>
          </span>
        ))}
      </div>
    </section>
  );
}

import { profile } from "../data";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-cyan-500/10 bg-[var(--color-ink-950)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-ink-400">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-cyan-500/50" />
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        </div>
        <p className="font-mono text-xs text-ink-500">
          Built with React · Tailwind CSS · Framer Motion
        </p>
      </div>
    </footer>
  );
}

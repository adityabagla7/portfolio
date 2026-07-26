import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "../lib/data";

export default function Contact() {
  return (
    <footer id="contact" className="border-t border-line px-5 sm:px-8 py-20 grid-overlay">
      <div className="max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="mono text-bid text-sm mb-4"
        >
          $ echo "let's build something"
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-8"
        >
          Open to backend, infra &amp; quant-adjacent roles.
        </motion.h2>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-bid text-void font-semibold px-5 py-3 text-sm hover:bg-bid/90 transition-colors"
          >
            <Mail size={16} /> {profile.email}
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm text-ink-dim hover:border-bid/40 hover:text-ink transition-colors"
          >
            <Phone size={16} /> {profile.phone}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm text-ink-dim hover:border-bid/40 hover:text-ink transition-colors"
          >
            <GithubIcon size={16} /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-sm text-ink-dim hover:border-bid/40 hover:text-ink transition-colors"
          >
            <LinkedinIcon size={16} /> LinkedIn
          </a>
        </div>

        <p className="mono text-[11px] text-ink-faint">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}

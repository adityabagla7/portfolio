import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import OrderBookVisual from "./OrderBookVisual";
import { profile } from "../lib/data";
import { useTyping } from "../lib/useTyping";

export default function Hero() {
  const { output, done } = useTyping("whoami", 90, 500);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-5 sm:px-8 pt-28 pb-16 grid-overlay">
      <div className="max-w-5xl mx-auto w-full grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div>
          <div className="mono text-sm text-ink-faint mb-6">
            <span className="text-bid">guest@portfolio</span>
            <span className="text-ink-faint">:~$ </span>
            <span className="text-ink-dim">{output}</span>
            <span className={`inline-block w-2 h-4 bg-ink-dim ml-0.5 align-middle ${done ? "caret" : ""}`} />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-[1.02] mb-6"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="mono text-lg sm:text-xl text-bid text-glow-bid mb-4"
          >
            &gt; {profile.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.45, duration: 0.6 }}
            className="text-ink-dim text-base sm:text-lg max-w-md mb-9 leading-relaxed"
          >
            {profile.tagline} Currently building the last mile between financial data and the people who act on it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-bid text-void font-semibold px-4 py-2.5 text-sm hover:bg-bid/90 transition-colors"
            >
              <Mail size={16} /> Contact
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm text-ink-dim hover:border-bid/40 hover:text-ink transition-colors"
            >
              <GithubIcon size={16} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm text-ink-dim hover:border-bid/40 hover:text-ink transition-colors"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.7, ease: "easeOut" }}
        >
          <OrderBookVisual />
          <p className="mono text-[11px] text-ink-faint mt-3 text-center">
            a live simulation of the matching engine described below ↓
          </p>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-faint"
      >
        <ArrowDown size={20} />
      </motion.div>
    </section>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import { experience } from "../lib/data";

function JobCard({ job, index }: { job: (typeof experience)[number]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const isCoinbase = job.company.includes("Coinbase");

  const accentClass = isCoinbase
    ? "hover:border-amber/30 hover:shadow-[0_0_24px_rgba(255,176,32,0.08)]"
    : "hover:border-bid/30 hover:shadow-[0_0_24px_rgba(23,232,143,0.08)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.008, y: -2 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative rounded-lg border border-line bg-panel/60 overflow-hidden transition-all duration-300 ${accentClass} ${hovered ? "bg-panel/75" : ""}`}
    >
      <div
        className={`absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-300 ${hovered ? "opacity-100" : ""}`}
        style={{
          background: isCoinbase
            ? "radial-gradient(ellipse at 20% 0%, rgba(255,176,32,0.06) 0%, transparent 60%)"
            : "radial-gradient(ellipse at 20% 0%, rgba(23,232,143,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b border-line bg-panel-2/50 relative">
        <div className="flex items-center gap-2 mono text-xs text-ink-faint">
          <span className="h-2 w-2 rounded-full bg-ask" />
          <span className="h-2 w-2 rounded-full bg-amber" />
          <span className="h-2 w-2 rounded-full bg-bid" />
          <span className="ml-2">{job.log}</span>
        </div>
        <span className="mono text-xs text-ink-faint">{job.period}</span>
      </div>

      <div className="px-5 py-5 relative">
        <div className="flex items-baseline justify-between flex-wrap gap-1 mb-4">
          <h3
            className={`text-xl font-bold transition-colors ${hovered ? (isCoinbase ? "text-amber" : "text-bid") : "text-ink"}`}
          >
            {job.company}
          </h3>
          <span className={`mono text-sm ml-3 ${isCoinbase ? "text-amber" : "text-bid"}`}>{job.role}</span>
        </div>

        <ul className="space-y-2.5">
          {job.bullets.map((b, bi) => (
            <motion.li
              key={bi}
              initial={false}
              animate={{
                x: hovered ? 4 : 0,
                color: hovered ? "var(--color-ink)" : "var(--color-ink-dim)",
              }}
              transition={{ delay: bi * 0.03, duration: 0.2 }}
              className="flex gap-3 text-[15px] leading-relaxed"
            >
              <span className={`mono shrink-0 transition-colors ${hovered ? "text-bid" : "text-amber"}`}>›</span>
              <span>{b}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" command="tail -f experience.log" title="Experience">
      <div className="space-y-6">
        {experience.map((job, i) => (
          <JobCard key={job.company} job={job} index={i} />
        ))}
      </div>
    </Section>
  );
}

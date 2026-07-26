import { motion } from "framer-motion";
import Section from "./Section";
import { education } from "../lib/data";

export default function Education() {
  return (
    <Section id="education" command="cat education.log" title="Education">
      <div className="relative pl-6 border-l border-line space-y-8">
        {education.map((e, i) => (
          <motion.div
            key={e.school}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative"
          >
            <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-bid shadow-[0_0_10px_rgba(23,232,143,0.6)]" />
            <div className="flex flex-wrap items-baseline justify-between gap-1 mb-1">
              <h3 className="text-lg font-bold text-ink">{e.school}</h3>
              <span className="mono text-xs text-ink-faint">{e.period}</span>
            </div>
            <p className="text-bid mono text-sm mb-1">{e.degree}</p>
            <p className="text-ink-dim text-sm">{e.detail}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

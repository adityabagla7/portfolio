import { motion } from "framer-motion";
import Section from "./Section";
import { skills } from "../lib/data";

const groups: { label: string; items: string[]; color: string }[] = [
  { label: "languages", items: skills.languages, color: "text-bid" },
  { label: "tools_and_infra", items: skills.tools, color: "text-amber" },
  { label: "core_competencies", items: skills.core, color: "text-ink" },
  { label: "coursework", items: skills.coursework, color: "text-ink-dim" },
];

export default function Skills() {
  return (
    <Section id="skills" command="cat skills.json | jq ." title="Skills">
      <div className="rounded-lg border border-line bg-panel/60 p-6 sm:p-8 space-y-6">
        {groups.map((g, gi) => (
          <motion.div
            key={g.label}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-40px" }}
            transition={{ duration: 0.4, delay: gi * 0.08 }}
          >
            <div className="mono text-xs text-ink-faint mb-2.5">
              "<span className="text-amber">{g.label}</span>": [
            </div>
            <div className="flex flex-wrap gap-2 pl-4 mb-2">
              {g.items.map((item) => (
                <span
                  key={item}
                  className={`mono text-[12px] px-2.5 py-1 rounded border border-line-soft bg-panel-2/60 hover:border-bid/40 hover:-translate-y-0.5 transition-all cursor-default ${g.color}`}
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mono text-xs text-ink-faint">]</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

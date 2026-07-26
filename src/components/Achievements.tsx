import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Section from "./Section";
import { achievements, achievementNotes } from "../lib/data";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf: number;
    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="mono">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  return (
    <Section id="achievements" command="./run --benchmark achievements" title="Achievements">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {achievements.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-lg border border-line bg-panel/60 p-5 hover:border-amber/30 transition-colors"
          >
            <div className="text-3xl font-extrabold text-bid text-glow-bid mb-2">
              <Counter value={a.value} suffix={a.suffix} />
            </div>
            <div className="text-ink-dim text-sm leading-snug">{a.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="rounded-lg border border-line bg-panel/40 p-5">
        <ul className="space-y-2">
          {achievementNotes.map((n, i) => (
            <li key={i} className="flex gap-3 text-ink-dim text-[15px] leading-relaxed">
              <span className="mono text-bid shrink-0">✓</span>
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

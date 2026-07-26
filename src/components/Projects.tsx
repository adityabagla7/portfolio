import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import { projects } from "../lib/data";

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(0)`,
    });
  }

  function handleLeave() {
    setStyle({ transform: "perspective(900px) rotateY(0deg) rotateX(0deg)" });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transition: "transform 0.25s ease-out", ...style }}
      className="h-full"
    >
      {children}
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" command="ls -la ./projects" title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <TiltCard>
              <div className="h-full rounded-lg border border-line bg-gradient-to-b from-panel/80 to-panel-2/60 backdrop-blur-sm p-6 flex flex-col hover:border-bid/30 transition-colors">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <h3 className="text-lg font-bold text-ink leading-snug">{p.name}</h3>
                  <span className="mono text-[11px] text-ink-faint whitespace-nowrap pt-1">{p.period}</span>
                </div>
                <p className="mono text-xs text-amber mb-4">{p.subtitle}</p>

                <ul className="space-y-2 mb-5">
                  {p.bullets.map((b, bi) => (
                    <li key={bi} className="flex gap-2.5 text-ink-dim text-sm leading-relaxed">
                      <span className="text-bid shrink-0">▸</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-2 pt-4 border-t border-line-soft">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="mono text-[10px] px-2 py-1 rounded border border-line text-ink-faint"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

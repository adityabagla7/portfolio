import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function Section({
  id,
  command,
  title,
  children,
}: {
  id: string;
  command: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex items-baseline gap-3 mb-8">
          <span className="mono text-bid text-sm">$</span>
          <span className="mono text-ink-dim text-sm">{command}</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10 text-ink">{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}

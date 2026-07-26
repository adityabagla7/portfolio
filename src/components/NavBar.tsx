import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

const links = [
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "achievements", label: "achievements" },
  { id: "education", label: "education" },
  { id: "contact", label: "contact" },
];

export default function NavBar() {
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-void/80 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#" className="mono text-sm font-bold text-ink">
          <span className="text-bid">$</span> bagla<span className="text-ink-faint">--portfolio</span>
        </a>
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="mono text-xs text-ink-faint hover:text-bid transition-colors"
            >
              ./{l.label}
            </a>
          ))}
        </div>
      </nav>
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-[2px] bg-bid origin-left"
      />
    </header>
  );
}

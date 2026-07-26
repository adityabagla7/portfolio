import { useEffect, useRef } from "react";

type Column = { x: number; y: number; speed: number; chars: string[]; head: number };
type Terminal = { x: number; y: number; w: number; h: number; lines: string[]; scroll: number; title: string };

const CODE_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789_{}[]();=<>/|&!@#$%";

const TERMINAL_SNIPPETS = [
  [
    "$ cargo build --release",
    "   Compiling matching-engine v0.4.2",
    "   Compiling order-router v0.2.1",
    "    Finished release [optimized] target(s) in 12.4s",
    "$ kubectl rollout status deploy/api-gateway",
    "deployment \"api-gateway\" successfully rolled out",
    "$ curl -s localhost:8080/health | jq .status",
    "\"ok\"",
  ],
  [
    "$ npm run test -- --grep pipeline",
    "  ✓ decodes kafka payload (4ms)",
    "  ✓ routes to correct shard (2ms)",
    "  ✓ idempotent replay safe (11ms)",
    "  3 passing (28ms)",
    "$ git log --oneline -4",
    "a3f91c2 feat: batch order ingestion",
    "8b2d104 fix: p99 latency spike on rebalance",
  ],
  [
    "$ python pipeline/run.py --dry-run",
    "[INFO] loading config from config/prod.yaml",
    "[INFO] connected to postgres://***@db.internal:5432",
    "[INFO] processed 128,402 rows in 3.2s",
    "[INFO] p99 latency: 8.4ms ✓",
    "$ tail -f logs/match_engine.log",
    "2026-07-26 14:02:11 fill id=88421 qty=0.5",
  ],
];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function randomChar() {
  return CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
}

function makeColumns(w: number, h: number): Column[] {
  const colW = 16;
  const count = Math.ceil(w / colW) + 2;
  return Array.from({ length: count }, (_, i) => ({
    x: i * colW,
    y: rand(-h, 0),
    speed: rand(1.2, 3.8),
    chars: Array.from({ length: rand(18, 32) }, () => randomChar()),
    head: 0,
  }));
}

function makeTerminals(w: number, h: number): Terminal[] {
  const tw = Math.min(340, w * 0.28);
  const th = 130;
  return [
    { x: w * 0.04, y: h * 0.12, w: tw, h: th, lines: TERMINAL_SNIPPETS[0], scroll: 0, title: "build.sh" },
    { x: w * 0.68, y: h * 0.55, w: tw, h: th, lines: TERMINAL_SNIPPETS[1], scroll: 0, title: "test.sh" },
    { x: w * 0.38, y: h * 0.78, w: tw * 0.95, h: th, lines: TERMINAL_SNIPPETS[2], scroll: 0, title: "pipeline.log" },
  ];
}

// Generous 2D code rain + floating terminal windows -- the main coder aesthetic.
export default function CodeRainBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let columns: Column[] = [];
    let terminals: Terminal[] = [];
    let raf = 0;
    let frame = 0;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * devicePixelRatio;
      canvas!.height = h * devicePixelRatio;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      columns = makeColumns(w, h);
      terminals = makeTerminals(w, h);
    }

    function drawTerminals() {
      ctx!.font = "11px JetBrains Mono, monospace";
      for (const term of terminals) {
        term.scroll += 0.15;
        if (term.scroll > term.lines.length * 16 + 40) term.scroll = 0;

        ctx!.fillStyle = "rgba(14, 20, 23, 0.55)";
        ctx!.strokeStyle = "rgba(28, 39, 44, 0.9)";
        ctx!.lineWidth = 1;
        ctx!.beginPath();
        ctx!.roundRect(term.x, term.y, term.w, term.h, 6);
        ctx!.fill();
        ctx!.stroke();

        ctx!.fillStyle = "rgba(16, 24, 28, 0.7)";
        ctx!.fillRect(term.x, term.y, term.w, 22);
        ctx!.strokeStyle = "rgba(28, 39, 44, 0.6)";
        ctx!.beginPath();
        ctx!.moveTo(term.x, term.y + 22);
        ctx!.lineTo(term.x + term.w, term.y + 22);
        ctx!.stroke();

        const dots = ["#ff5c5c", "#ffb020", "#17e88f"];
        dots.forEach((c, i) => {
          ctx!.beginPath();
          ctx!.arc(term.x + 10 + i * 14, term.y + 11, 3.5, 0, Math.PI * 2);
          ctx!.fillStyle = c;
          ctx!.globalAlpha = 0.55;
          ctx!.fill();
          ctx!.globalAlpha = 1;
        });

        ctx!.fillStyle = "rgba(83, 97, 102, 0.7)";
        ctx!.font = "10px JetBrains Mono, monospace";
        ctx!.fillText(term.title, term.x + 52, term.y + 15);

        ctx!.save();
        ctx!.beginPath();
        ctx!.rect(term.x + 8, term.y + 28, term.w - 16, term.h - 36);
        ctx!.clip();

        ctx!.font = "11px JetBrains Mono, monospace";
        let ly = term.y + 40 - (term.scroll % (term.lines.length * 16 + 20));
        for (const line of [...term.lines, ...term.lines]) {
          if (line.startsWith("$")) ctx!.fillStyle = "rgba(23, 232, 143, 0.45)";
          else if (line.includes("✓") || line.includes("ok")) ctx!.fillStyle = "rgba(23, 232, 143, 0.35)";
          else if (line.includes("Compiling") || line.includes("INFO")) ctx!.fillStyle = "rgba(147, 163, 168, 0.4)";
          else if (line.includes("fix:") || line.includes("feat:")) ctx!.fillStyle = "rgba(255, 176, 32, 0.38)";
          else ctx!.fillStyle = "rgba(83, 97, 102, 0.45)";
          ctx!.fillText(line, term.x + 12, ly);
          ly += 16;
        }
        ctx!.restore();
      }
    }

    function draw() {
      frame++;
      ctx!.clearRect(0, 0, w, h);

      ctx!.font = "12px JetBrains Mono, monospace";

      for (const col of columns) {
        col.y += col.speed;
        if (col.y > h + col.chars.length * 14) {
          col.y = rand(-400, -80);
          col.speed = rand(1.2, 3.8);
          col.chars = Array.from({ length: rand(18, 32) }, () => randomChar());
        }

        for (let i = 0; i < col.chars.length; i++) {
          const cy = col.y + i * 14;
          if (cy < -14 || cy > h + 14) continue;
          const isHead = i === col.chars.length - 1;
          if (isHead) {
            col.chars[i] = randomChar();
            ctx!.fillStyle = "rgba(23, 232, 143, 0.55)";
            ctx!.shadowColor = "rgba(23, 232, 143, 0.3)";
            ctx!.shadowBlur = 6;
          } else {
            const fade = 1 - i / col.chars.length;
            ctx!.fillStyle = `rgba(83, 97, 102, ${0.08 + fade * 0.18})`;
            ctx!.shadowBlur = 0;
          }
          ctx!.fillText(col.chars[i], col.x, cy);
          ctx!.shadowBlur = 0;
        }
      }

      drawTerminals();

      // faint IDE gutter line
      ctx!.strokeStyle = "rgba(28, 39, 44, 0.35)";
      ctx!.lineWidth = 1;
      ctx!.beginPath();
      ctx!.moveTo(48, 0);
      ctx!.lineTo(48, h);
      ctx!.stroke();

      // scrolling status bar
      if (frame % 2 === 0) {
        ctx!.fillStyle = "rgba(14, 20, 23, 0.5)";
        ctx!.fillRect(0, h - 22, w, 22);
        ctx!.font = "10px JetBrains Mono, monospace";
        ctx!.fillStyle = "rgba(83, 97, 102, 0.55)";
        const status = `main ● UTF-8 ● LF ● TypeScript React ● ${(Date.now() / 1000).toFixed(0)} ● git main`;
        ctx!.fillText(status, 12, h - 8);
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="fixed inset-0 z-[1] pointer-events-none opacity-55"
    />
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

type Level = { price: number; size: number };

function seedLevels(base: number, side: "bid" | "ask"): Level[] {
  const levels: Level[] = [];
  for (let i = 0; i < 8; i++) {
    const price = side === "bid" ? base - i * 0.25 : base + 0.25 + i * 0.25;
    levels.push({ price, size: Math.max(4, Math.round(60 * Math.exp(-i * 0.32) + Math.random() * 20)) });
  }
  return levels;
}

function Sparkline({ points }: { points: number[] }) {
  const { path, lastUp } = useMemo(() => {
    if (points.length < 2) return { path: "", lastUp: true };
    const min = Math.min(...points);
    const max = Math.max(...points);
    const range = max - min || 1;
    const w = 100;
    const h = 28;
    const step = w / (points.length - 1);
    const coords = points.map((p, i) => {
      const x = i * step;
      const y = h - ((p - min) / range) * h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return { path: coords.join(" "), lastUp: points[points.length - 1] >= points[points.length - 2] };
  }, [points]);

  return (
    <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="w-full h-7">
      <polyline
        points={path}
        fill="none"
        stroke={lastUp ? "var(--color-bid)" : "var(--color-ask)"}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

// A lightweight, self-contained simulation of a price-time-priority order book,
// styled after the fintech / low-latency matching-engine work described below:
// JPMorgan (market data & analytics) and Coinbase (distributed infra, gRPC).
export default function OrderBookVisual() {
  const base = 4187.5;
  const [bids, setBids] = useState<Level[]>(() => seedLevels(base, "bid"));
  const [asks, setAsks] = useState<Level[]>(() => seedLevels(base, "ask"));
  const [last, setLast] = useState<{ price: number; dir: "up" | "down" }>({ price: base, dir: "up" });
  const [history, setHistory] = useState<number[]>(() => Array.from({ length: 24 }, () => base));
  const [trades, setTrades] = useState<{ id: number; price: number; size: number; dir: "buy" | "sell" }[]>([]);
  const [latencyNs, setLatencyNs] = useState(84);
  const [throughput, setThroughput] = useState(212000);
  const idRef = useRef(0);

  useEffect(() => {
    const id = setInterval(() => {
      const dir: "buy" | "sell" = Math.random() > 0.5 ? "buy" : "sell";
      setBids((prev) => prev.map((l) => ({ ...l, size: Math.max(2, l.size + Math.round((Math.random() - 0.5) * 18)) })));
      setAsks((prev) => prev.map((l) => ({ ...l, size: Math.max(2, l.size + Math.round((Math.random() - 0.5) * 18)) })));
      setLast((prevLast) => {
        const tickSize = dir === "buy" ? 0.25 : -0.25;
        const jitter = Math.random() > 0.7 ? tickSize : 0;
        const price = Math.round((prevLast.price + jitter) * 100) / 100;
        setHistory((h) => [...h.slice(1), price]);
        return { price, dir: price >= prevLast.price ? "up" : "down" };
      });
      idRef.current += 1;
      setTrades((prev) => {
        const trade = {
          id: idRef.current,
          price: base + (Math.random() - 0.5) * 2,
          size: Math.round(1 + Math.random() * 12),
          dir,
        };
        return [trade, ...prev].slice(0, 6);
      });
      setLatencyNs(() => Math.round(62 + Math.random() * 55));
      setThroughput(() => Math.round(195000 + Math.random() * 40000));
    }, 850);
    return () => clearInterval(id);
  }, []);

  const maxSize = Math.max(...bids.map((b) => b.size), ...asks.map((a) => a.size), 1);
  const spread = Math.max(0, asks[0].price - bids[0].price);

  return (
    <div className="w-full rounded-lg border border-line bg-panel/70 backdrop-blur-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-line bg-panel-2/60">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-ask" />
          <span className="h-2 w-2 rounded-full bg-amber" />
          <span className="h-2 w-2 rounded-full bg-bid" />
          <span className="mono text-[11px] text-ink-faint ml-2 tracking-wider">ORDERBOOK.CPP — BAGLA/USD</span>
        </div>
        <span className="mono text-[11px] text-ink-faint">live sim</span>
      </div>

      <div className="grid grid-cols-2 gap-px bg-line-soft text-[13px]">
        {/* Bids */}
        <div className="bg-panel px-3 py-3">
          <div className="mono text-[10px] text-bid/70 mb-1.5 flex justify-between">
            <span>BID</span>
            <span>SIZE</span>
          </div>
          <div className="space-y-1">
            {bids.map((l, i) => (
              <div key={i} className="relative h-5">
                <div
                  className="absolute inset-y-0 right-0 bg-bid/10 rounded-sm transition-all duration-500"
                  style={{ width: `${(l.size / maxSize) * 100}%` }}
                />
                <div className="relative flex justify-between mono text-[11px] px-1 leading-5">
                  <span className="text-bid">{l.price.toFixed(2)}</span>
                  <span className="text-ink-dim">{l.size}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Asks */}
        <div className="bg-panel px-3 py-3">
          <div className="mono text-[10px] text-ask/70 mb-1.5 flex justify-between">
            <span>ASK</span>
            <span>SIZE</span>
          </div>
          <div className="space-y-1">
            {asks.map((l, i) => (
              <div key={i} className="relative h-5">
                <div
                  className="absolute inset-y-0 left-0 bg-ask/10 rounded-sm transition-all duration-500"
                  style={{ width: `${(l.size / maxSize) * 100}%` }}
                />
                <div className="relative flex justify-between mono text-[11px] px-1 leading-5">
                  <span className="text-ink-dim">{l.size}</span>
                  <span className="text-ask">{l.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-2 border-t border-b border-line bg-panel-2/50">
        <span className="mono text-[10px] text-ink-faint">LAST</span>
        <motion.span
          key={last.price}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          className={`mono text-sm font-bold ${last.dir === "up" ? "text-bid" : "text-ask"}`}
        >
          {last.price.toFixed(2)}
        </motion.span>
        <span className="mono text-[10px] text-ink-faint">SPREAD {spread.toFixed(2)}</span>
      </div>

      {/* Engine telemetry: sparkline + latency/throughput, tying the demo back to the
          zero-heap-alloc, O(1)-cancel matching engine described in the Projects section */}
      <div className="px-4 py-3 border-b border-line">
        <div className="flex items-center justify-between mb-1.5">
          <span className="mono text-[10px] text-ink-faint">PRICE (24 TICKS)</span>
          <span className="mono text-[10px] text-ink-faint">ENGINE TELEMETRY</span>
        </div>
        <div className="grid grid-cols-[1fr_auto] gap-4 items-center">
          <Sparkline points={history} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-right">
            <span className="mono text-[10px] text-ink-faint">P99 LAT</span>
            <span className="mono text-[11px] text-amber">{latencyNs} ns</span>
            <span className="mono text-[10px] text-ink-faint">THROUGHPUT</span>
            <span className="mono text-[11px] text-bid">{(throughput / 1000).toFixed(0)}k ord/s</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-3">
        <div className="mono text-[10px] text-ink-faint mb-1.5">RECENT MATCHES</div>
        <div className="space-y-0.5">
          {trades.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex justify-between mono text-[11px]"
            >
              <span className={t.dir === "buy" ? "text-bid" : "text-ask"}>{t.dir.toUpperCase()}</span>
              <span className="text-ink-dim">{t.price.toFixed(2)}</span>
              <span className="text-ink-faint">x{t.size}</span>
            </motion.div>
          ))}
          {trades.length === 0 && <div className="mono text-[11px] text-ink-faint">awaiting fills…</div>}
        </div>
      </div>
    </div>
  );
}

import { tickerSeed } from "../lib/data";

export default function TickerTape() {
  const items = [...tickerSeed, ...tickerSeed];
  return (
    <div className="w-full border-y border-line bg-panel/80 overflow-hidden select-none">
      <div className="flex w-max animate-[ticker_32s_linear_infinite] hover:[animation-play-state:paused]">
        {[...items, ...items].map((t, i) => (
          <div key={i} className="flex items-center gap-2 px-6 py-2.5 mono text-[12px] whitespace-nowrap">
            <span className="text-ink-dim">{t.symbol}</span>
            <span className={t.delta >= 0 ? "text-bid" : "text-ask"}>
              {t.delta >= 0 ? "▲" : "▼"} {Math.abs(t.delta).toFixed(1)}%
            </span>
            <span className="text-ink-faint">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}

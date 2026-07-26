import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const SNIPPETS = [
  `async fn match_order(book: &OrderBook, side: Side, qty: f64) -> Result<Fill> {
    let level = book.best_level(side);
    while qty > 0.0 && level.is_some() {
        let (price, avail) = level.unwrap();
        let fill = qty.min(avail);
        book.decrement(price, fill);
        qty -= fill;
        level = book.best_level(side);
    }
    Ok(Fill { qty, ts: now() })
}`,
  `func (s *Pipeline) Run(ctx context.Context, msg *Message) error {
    span, ctx := tracer.Start(ctx, "pipeline.run")
    defer span.End()
    parsed, err := s.decoder.Decode(msg.Value)
    if err != nil { return fmt.Errorf("decode: %w", err) }
    return s.sink.Write(ctx, parsed)
}`,
  `class MatchingEngine {
  constructor(private book: OrderBook) {}
  submit(order: Order): Fill[] {
    const fills: Fill[] = [];
    while (order.remaining > 0) {
      const contra = this.book.top(order.side.opposite());
      if (!contra || !crosses(order, contra)) break;
      fills.push(this.book.execute(order, contra));
    }
    return fills;
  }
}`,
  `SELECT t.id, t.symbol, t.qty, t.price, t.ts
FROM trades t
JOIN order_book ob ON ob.symbol = t.symbol
WHERE t.ts > NOW() - INTERVAL '1 hour'
ORDER BY t.ts DESC
LIMIT 500;`,
  `void ShardRouter::route(const Order& o) {
  auto shard = consistent_hash(o.symbol, shards_.size());
  auto& queue = outbound_[shard];
  queue.push(serialize(o));
  metrics_.increment("orders.routed", {{"shard", std::to_string(shard)}});
}`,
  `pub async fn consume_stream(
    consumer: &KafkaConsumer,
    handler: impl Fn(Record) -> Result<()>,
) -> Result<()> {
    loop {
        let batch = consumer.poll(Duration::from_millis(50)).await?;
        for record in batch {
            handler(record)?;
        }
    }
}`,
];

const KEYWORDS = new Set([
  "async", "fn", "func", "class", "const", "let", "var", "return", "if", "else",
  "while", "for", "loop", "pub", "void", "SELECT", "FROM", "WHERE", "ORDER", "BY",
  "LIMIT", "JOIN", "await", "defer", "break", "Ok", "Err", "Result", "error",
]);

type PlaneDef = {
  snippet: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number];
  speed: number;
  opacity: number;
};

function drawCode(ctx: CanvasRenderingContext2D, w: number, h: number, snippet: string) {
  ctx.fillStyle = "#070a0c";
  ctx.fillRect(0, 0, w, h);
  ctx.font = "13px JetBrains Mono, ui-monospace, monospace";
  const lines = snippet.split("\n");
  const lineH = 18;
  let y = 24;

  const drawLines = (offsetY: number) => {
    y = offsetY;
    for (const line of lines) {
      if (y > h + lineH) break;
      if (y < -lineH) { y += lineH; continue; }
      let x = 16;
      const tokens = line.split(/(\s+|[{}();,.]|->|::)/);
      for (const tok of tokens) {
        if (!tok) continue;
        if (KEYWORDS.has(tok)) ctx.fillStyle = "rgba(23, 232, 143, 0.55)";
        else if (tok.startsWith('"') || tok.startsWith("'")) ctx.fillStyle = "rgba(255, 176, 32, 0.45)";
        else if (tok.startsWith("//") || tok.startsWith("--")) ctx.fillStyle = "rgba(83, 97, 102, 0.35)";
        else ctx.fillStyle = "rgba(147, 163, 168, 0.38)";
        ctx.fillText(tok, x, y);
        x += ctx.measureText(tok).width;
      }
      y += lineH;
    }
  };

  drawLines(24);
  drawLines(24 + lines.length * lineH + 40);
}

function makeTexture(snippet: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 1280;
  const ctx = canvas.getContext("2d")!;
  drawCode(ctx, canvas.width, canvas.height, snippet);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function CodePlane({ def }: { def: PlaneDef }) {
  const mesh = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => makeTexture(def.snippet), [def.snippet]);

  useFrame((_, delta) => {
    texture.offset.y -= delta * def.speed;
    texture.needsUpdate = false;
    if (mesh.current) {
      mesh.current.position.y = def.position[1] + Math.sin(Date.now() * 0.0003 + def.position[0]) * 0.08;
    }
  });

  return (
    <mesh ref={mesh} position={def.position} rotation={def.rotation}>
      <planeGeometry args={def.scale} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={def.opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

// Dim tilted IDE panes with scrolling source -- terminal energy, not space debris.
export default function CodeStream3D() {
  const planes = useMemo<PlaneDef[]>(
    () => [
      { snippet: SNIPPETS[0], position: [-5.5, 0.2, -9], rotation: [0, 0.35, 0.04], scale: [5.5, 7], speed: 0.035, opacity: 0.14 },
      { snippet: SNIPPETS[1], position: [5.8, -0.4, -10], rotation: [0, -0.42, -0.03], scale: [5, 6.5], speed: 0.028, opacity: 0.12 },
      { snippet: SNIPPETS[2], position: [-2, -1.2, -12], rotation: [0.05, 0.15, 0], scale: [4.5, 5.5], speed: 0.022, opacity: 0.1 },
      { snippet: SNIPPETS[3], position: [3.2, 1, -11], rotation: [-0.04, -0.2, 0.02], scale: [4.8, 6], speed: 0.03, opacity: 0.11 },
      { snippet: SNIPPETS[4], position: [0, 0.6, -14], rotation: [0, 0, 0], scale: [6, 7.5], speed: 0.018, opacity: 0.08 },
      { snippet: SNIPPETS[5], position: [-7, 0.8, -13], rotation: [0, 0.55, 0.06], scale: [4, 5], speed: 0.025, opacity: 0.09 },
    ],
    []
  );

  return (
    <>
      {planes.map((def, i) => (
        <CodePlane key={i} def={def} />
      ))}
    </>
  );
}

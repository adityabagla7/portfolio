import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const BID = "#17e88f";
const ASK = "#ff5c5c";

type Candle = {
  x: number;
  bodyH: number;
  wickH: number;
  up: boolean;
  seed: number;
};

function makeCandles(n: number): Candle[] {
  const candles: Candle[] = [];
  for (let i = 0; i < n; i++) {
    candles.push({
      x: (i - (n - 1) / 2) * 0.62,
      bodyH: 0.5 + Math.random() * 1.1,
      wickH: 0.15 + Math.random() * 0.35,
      up: Math.random() > 0.45,
      seed: Math.random() * 100,
    });
  }
  return candles;
}

// A subtle, background-only 3D candlestick cluster -- a nod to market-data
// charts (JPMorgan) rather than a torus-knot centerpiece competing for
// attention. Kept small, dim, and far behind the page content.
function CandleMesh({ candle, progressRef }: { candle: Candle; progressRef: React.MutableRefObject<number> }) {
  const body = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }, delta) => {
    if (!body.current || !group.current) return;
    const p = progressRef.current;
    const t = clock.elapsedTime * 0.35 + candle.seed;
    const wobble = Math.sin(t + p * Math.PI * 2) * 0.12;
    const scaleY = Math.max(0.25, candle.bodyH + wobble);
    body.current.scale.y += (scaleY - body.current.scale.y) * Math.min(1, delta * 2);
    group.current.position.y = Math.sin(p * Math.PI * 2 + candle.seed) * 0.15;
  });

  const color = candle.up ? BID : ASK;

  return (
    <group ref={group} position={[candle.x, 0, 0]}>
      <mesh ref={body} scale={[1, candle.bodyH, 1]}>
        <boxGeometry args={[0.22, 1, 0.22]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.32} />
      </mesh>
      <mesh position={[0, (candle.bodyH + candle.wickH) / 2 + 0.05, 0]}>
        <boxGeometry args={[0.04, candle.wickH, 0.04]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.24} />
      </mesh>
      <mesh position={[0, -(candle.bodyH + candle.wickH) / 2 - 0.05, 0]}>
        <boxGeometry args={[0.04, candle.wickH, 0.04]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.24} />
      </mesh>
    </group>
  );
}

export default function EngineCore({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const candles = useMemo(() => makeCandles(9), []);

  useFrame((_, delta) => {
    if (!group.current) return;
    const p = progressRef.current;
    // gentle, fully reversible rotation tied to scroll -- winds and unwinds
    group.current.rotation.y += ((p - 0.5) * 0.7 - group.current.rotation.y) * Math.min(1, delta * 1.2);
  });

  return (
    <group ref={group} position={[0, 0, -7]}>
      {candles.map((c, i) => (
        <CandleMesh key={i} candle={c} progressRef={progressRef} />
      ))}
    </group>
  );
}

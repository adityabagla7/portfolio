import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import CodeStream3D from "./CodeStream3D";
import { useScrollProgressRef } from "../../lib/useScrollProgress";

function Rig({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const mouse = useRef({ x: 0, y: 0 });
  const group = useRef<import("three").Group>(null);

  useEffect(() => {
    function onMove(e: PointerEvent) {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    if (!group.current) return;
    const p = progressRef.current;
    const targetY = mouse.current.x * 0.04 + (p - 0.5) * 0.15;
    const targetX = mouse.current.y * 0.03;
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 1.2);
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 1.2);
  });

  return (
    <group ref={group}>
      <CodeStream3D />
    </group>
  );
}

export default function Scene3D() {
  const { progress } = useScrollProgressRef();

  return (
    <Canvas
      dpr={[1, 1.25]}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 8], fov: 50 }}
      style={{ position: "fixed", inset: 0, zIndex: 0, opacity: 0.42 }}
    >
      <Rig progressRef={progress} />
    </Canvas>
  );
}

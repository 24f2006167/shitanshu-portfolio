"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

export type SphereMode = "sphere" | "ocean" | "helix";

function MorphingNodeMesh({
  mode,
  reducedMotion,
  isMobile,
}: {
  mode: SphereMode;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const timerRef = useRef<THREE.Timer | null>(null);

  const count = isMobile ? 320 : 640;

  const { baseSphere, baseOcean, baseHelix, colors } = useMemo(() => {
    const s = new Float32Array(count * 3);
    const o = new Float32Array(count * 3);
    const h = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const cGold = new THREE.Color("#38bdf8");
    const cMaroon = new THREE.Color("#818cf8");

    const gridSide = Math.ceil(Math.sqrt(count));

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65;
      s[i3] = r * Math.sin(phi) * Math.cos(theta);
      s[i3 + 1] = r * Math.cos(phi);
      s[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const gx = ((i % gridSide) / gridSide - 0.5) * 3.2;
      const gz = (Math.floor(i / gridSide) / gridSide - 0.5) * 3.2;
      o[i3] = gx;
      o[i3 + 1] = Math.sin(gx * 2.0) * 0.35 + Math.cos(gz * 2.2) * 0.3;
      o[i3 + 2] = gz;

      const t = (i / count) * Math.PI * 10;
      const strand = i % 2 === 0 ? 1 : -1;
      h[i3] = Math.cos(t) * 1.15 * strand;
      h[i3 + 1] = ((i / count) - 0.5) * 3.0;
      h[i3 + 2] = Math.sin(t) * 1.15 * strand;

      const mix = i % 3 === 0 ? cMaroon : cGold;
      cols[i3] = mix.r;
      cols[i3 + 1] = mix.g;
      cols[i3 + 2] = mix.b;
    }

    return { baseSphere: s, baseOcean: o, baseHelix: h, colors: cols };
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(baseSphere), 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [baseSphere, colors]);

  useFrame((state) => {
    if (!timerRef.current) timerRef.current = new THREE.Timer();
    timerRef.current.update();
    const elapsed = timerRef.current.getElapsed();

    const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const target = mode === "ocean" ? baseOcean : mode === "helix" ? baseHelix : baseSphere;
    const lerpFactor = reducedMotion ? 1 : 0.08;

    for (let i = 0; i < arr.length; i++) {
      arr[i] += (target[i] - arr[i]) * lerpFactor;
    }
    posAttr.needsUpdate = true;

    if (reducedMotion || !groupRef.current) return;

    groupRef.current.rotation.y = elapsed * 0.16;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.2,
      0.06
    );
  });

  return (
    <group ref={groupRef}>
      {mode === "sphere" && (
        <mesh>
          <icosahedronGeometry args={[1.6, 2]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.22} />
        </mesh>
      )}
      <points geometry={geometry}>
        <pointsMaterial
          size={isMobile ? 0.06 : 0.048}
          vertexColors
          transparent
          opacity={0.92}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export function AmbientSphere({ mode = "sphere" }: { mode?: SphereMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMq);

    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);

    const el = containerRef.current;
    if (!el) {
      return () => {
        mq.removeEventListener("change", onMq);
        window.removeEventListener("resize", onResize);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);

    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" aria-label="Draggable 3D neural sphere">
      <Canvas
        camera={{ position: [0, 0, 4.4], fov: 44 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        frameloop={inView ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
        fallback={
          <div className="w-full h-full flex items-center justify-center font-mono-label text-[12px] text-[#c2aab2]">
            3D PREVIEW UNAVAILABLE
          </div>
        }
      >
        <MorphingNodeMesh mode={mode} reducedMotion={reducedMotion} isMobile={isMobile} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}

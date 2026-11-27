import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

const RADIUS = 1.12;
const DHAKA = { lat: 23.8103, lon: 90.4125 };

/** Soft round sprite texture (PointsMaterial squares → circles / glows). */
function makeDotTexture(inner: string, outer: string): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner);
  g.addColorStop(0.45, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function latLonToVec3(lat: number, lon: number, r: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

/** Evenly distributed points on a sphere (Fibonacci lattice). */
function fibonacciSphere(count: number, r: number): Float32Array {
  const pos = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pos[i * 3] = Math.cos(theta) * rad * r;
    pos[i * 3 + 1] = y * r;
    pos[i * 3 + 2] = Math.sin(theta) * rad * r;
  }
  return pos;
}

interface Arc {
  curve: THREE.QuadraticBezierCurve3;
  offset: number;
  speed: number;
}

function useGlobeData(wide: boolean) {
  return useMemo(() => {
    const count = wide ? 2600 : 1300;
    const arcCount = wide ? 16 : 9;

    const positions = fibonacciSphere(count, RADIUS);
    const colors = new Float32Array(count * 3);
    const amber = new THREE.Color("#1c1c1c");
    const dim = new THREE.Color("#8f8f8f");
    for (let i = 0; i < count; i++) {
      const c = Math.random() > 0.72 ? amber : dim.clone().lerp(amber, Math.random() * 0.5);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const arcs: Arc[] = [];
    for (let i = 0; i < arcCount; i++) {
      const a = new THREE.Vector3().setFromSphericalCoords(
        RADIUS,
        Math.acos(2 * Math.random() - 1),
        Math.random() * Math.PI * 2
      );
      const b = new THREE.Vector3().setFromSphericalCoords(
        RADIUS,
        Math.acos(2 * Math.random() - 1),
        Math.random() * Math.PI * 2
      );
      const mid = a
        .clone()
        .add(b)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(RADIUS * (1.28 + Math.random() * 0.25));
      arcs.push({
        curve: new THREE.QuadraticBezierCurve3(a, mid, b),
        offset: Math.random(),
        speed: 0.12 + Math.random() * 0.2,
      });
    }

    const dhaka = latLonToVec3(DHAKA.lat, DHAKA.lon, RADIUS * 1.005);
    return { positions, colors, arcs, dhaka };
  }, [wide]);
}

function Globe({
  wide,
  reduce,
  scrollRef,
}: {
  wide: boolean;
  reduce: boolean;
  scrollRef?: RefObject<number>;
}) {
  const spin = useRef<THREE.Group>(null);
  const packetsRef = useRef<THREE.Points>(null);
  const markerRef = useRef<THREE.Sprite>(null);
  const { positions, colors, arcs, dhaka } = useGlobeData(wide);

  const dot = useMemo(() => makeDotTexture("rgba(23,23,23,1)", "rgba(23,23,23,0)"), []);
  const red = useMemo(() => makeDotTexture("rgba(230,51,18,1)", "rgba(230,51,18,0)"), []);

  const arcLines = useMemo(
    () =>
      arcs.map((arc) => {
        const geo = new THREE.BufferGeometry().setFromPoints(arc.curve.getPoints(72));
        const mat = new THREE.LineBasicMaterial({
          color: "#166534",
          transparent: true,
          opacity: 0.3,
          depthWrite: false,
        });
        return new THREE.Line(geo, mat);
      }),
    [arcs]
  );

  const packetGeo = useMemo(() => {
    const arr = new Float32Array(arcs.length * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, [arcs.length]);

  const parallax = useRef({ x: 0, y: 0 });

  useFrame((state, dt) => {
    const g = spin.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const scroll = scrollRef?.current ?? 0;

    if (!reduce) {
      // scroll-linked spin + drift: the globe keeps turning as the page scrolls
      g.rotation.y = t * 0.055 + scroll * 0.0009;
      parallax.current.x += (state.pointer.x - parallax.current.x) * 0.045;
      parallax.current.y += (state.pointer.y - parallax.current.y) * 0.045;
      g.rotation.x = parallax.current.y * 0.16 + 0.12 + scroll * 0.00012;
      g.position.y = Math.sin(t * 0.4) * 0.03 + scroll * 0.0006;

      const attr = packetsRef.current?.geometry.getAttribute("position") as
        | THREE.BufferAttribute
        | undefined;
      if (attr) {
        const arr = attr.array as Float32Array;
        arcs.forEach((arc, i) => {
          const p = (t * arc.speed + arc.offset) % 1;
          const v = arc.curve.getPoint(p);
          arr[i * 3] = v.x;
          arr[i * 3 + 1] = v.y;
          arr[i * 3 + 2] = v.z;
        });
        attr.needsUpdate = true; // GPU re-upload after buffer mutation
      }

      if (markerRef.current) {
        const s = 0.055 + Math.abs(Math.sin(t * 2.1)) * 0.035;
        markerRef.current.scale.setScalar(s);
      }
    }
    void dt;
  });

  return (
    <group position={[wide ? 1.02 : 0.42, wide ? 0.04 : 0.5, 0]} scale={wide ? 0.8 : 0.6}>
      <group ref={spin}>
        {/* occluder core — paper-toned, hides back-side points so the sphere reads as a body */}
        <mesh>
          <sphereGeometry args={[RADIUS * 0.985, 48, 48]} />
          <meshBasicMaterial color="#fbfaf7" />
        </mesh>

        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.017}
            vertexColors
            map={dot}
            transparent
            alphaTest={0.02}
            depthWrite={false}
            sizeAttenuation
            opacity={0.95}
          />
        </points>

        {arcLines.map((obj, i) => (
          <primitive key={i} object={obj} />
        ))}

        {!reduce && (
          <points ref={packetsRef} geometry={packetGeo}>
            <pointsMaterial
              size={0.032}
              color="#166534"
              map={dot}
              transparent
              alphaTest={0.02}
              depthWrite={false}
              sizeAttenuation
            />
          </points>
        )}

        {/* Dhaka — the operator's position */}
        <sprite ref={markerRef} position={dhaka} scale={0.06}>
          <spriteMaterial map={red} transparent depthWrite={false} />
        </sprite>
        <mesh position={dhaka}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshBasicMaterial color="#e63312" />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 3D data globe — the hero's signature layer. Particle sphere + live
 * data arcs + Dhaka beacon + halo + deep starfield. Lazy-loaded;
 * rendering pauses when the hero is offscreen or the tab is hidden.
 */
export function GlobeScene({ scrollRef }: { scrollRef?: RefObject<number> }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [wide, setWide] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia("(min-width: 961px)").matches
  );
  const reduce = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 961px)");
    const onMq = (e: MediaQueryListEvent) => setWide(e.matches);
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), {
      threshold: 0.02,
    });
    io.observe(host);
    const onVis = () => setActive(document.hidden ? false : true);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={hostRef} className="hero__globe" aria-hidden="true">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ fov: 42, position: [0, 0, 3.3] }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Globe wide={wide} reduce={!!reduce} scrollRef={scrollRef} />
      </Canvas>
    </div>
  );
}

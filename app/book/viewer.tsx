import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei/core/PerspectiveCamera";
import { useEffect, useMemo, useRef } from "react";
import * as T from "three";
import { Seat, Status, screen } from "./layout-data";
import { controller } from "./camera";
import { Lighting, room } from "./room";
import { chairs } from "./chairs";
import { projection } from "./screen";

type Props = {
  paused: boolean;
  seat: Seat | null;
  status: Status[];
  hover: number;
  title: string;
  onHover: (i: number) => void;
  onSelect: (i: number) => void;
  fail: () => void;
  reset: number;
};
function Scene({
  paused,
  seat,
  status,
  hover,
  title,
  onHover,
  onSelect,
  fail,
  reset,
}: Props) {
  const { gl, invalidate } = useThree();
  const [hall, rows, movie, flight] = useMemo(
    () => [room(), chairs(), projection(), controller(true)] as const,
    [],
  );
  const moving = useRef(true),
    lastDraw = useRef(-1);
  const reduced = useMemo(
    () => matchMedia("(prefers-reduced-motion: reduce)"),
    [],
  );
  useEffect(() => {
    rows.paint(status, hover);
    invalidate();
  }, [status, hover, rows, invalidate]);
  useEffect(() => {
    flight.rotate(0, 0);
    invalidate();
  }, [flight, reset, invalidate]);
  useEffect(() => {
    const el = gl.domElement;
    el.addEventListener("webglcontextlost", fail);
    const timer = setInterval(() => {
      if (!paused && !document.hidden && !reduced.matches) invalidate();
    }, 65);
    reduced.addEventListener("change", invalidateScene);
    function invalidateScene() {
      invalidate();
    }
    return () => {
      clearInterval(timer);
      el.removeEventListener("webglcontextlost", fail);
      reduced.removeEventListener("change", invalidateScene);
    };
  }, [paused, fail, gl, invalidate, reduced]);
  useEffect(
    () => () => {
      movie.texture.dispose();
      for (const obj of [hall, rows.group])
        obj.traverse((m) => {
          if (m instanceof T.Mesh) {
            m.geometry.dispose();
            m.material.map?.dispose();
            m.material.roughnessMap?.dispose();
            m.material.dispose();
            if (m instanceof T.InstancedMesh) m.dispose();
          }
        });
    },
    [hall, rows, movie],
  );
  useFrame(({ camera, clock }, dt) => {
    moving.current = flight.update(
      camera as T.PerspectiveCamera,
      seat,
      Math.min(dt, 0.16),
      reduced.matches,
    );
    if (!paused && moving.current) invalidate();
    if (clock.elapsedTime - lastDraw.current > 0.06) {
      movie.draw(reduced.matches ? 2 : clock.elapsedTime, title);
      lastDraw.current = clock.elapsedTime;
    }
  });
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    const el = gl.domElement,
      ray = new T.Raycaster(),
      point = new T.Vector2();
    let start: { x: number; y: number; yaw: number; pitch: number } | null =
        null,
      drag = false;
    function pick(e: PointerEvent) {
      const rect = el.getBoundingClientRect();
      point.set(
        (2 * (e.clientX - rect.left)) / rect.width - 1,
        1 - (2 * (e.clientY - rect.top)) / rect.height,
      );
      ray.setFromCamera(point, camera);
      return ray.intersectObject(rows.hit, false)[0]?.instanceId ?? -1;
    }
    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0 || moving.current) return;
      el.setPointerCapture(e.pointerId);
      drag = false;
      start = {
        x: e.clientX,
        y: e.clientY,
        yaw: flight.look.x,
        pitch: flight.look.y,
      };
    }
    function move(e: PointerEvent) {
      if (!e.isPrimary || moving.current) return;
      if (start) {
        const x = e.clientX - start.x,
          y = e.clientY - start.y;
        if (Math.hypot(x, y) > 5) drag = true;
        if (drag) {
          const limit = seat ? 0.55 : 0.24;
          flight.rotate(
            T.MathUtils.clamp(start.yaw + x * 0.003, -limit, limit),
            T.MathUtils.clamp(start.pitch + y * 0.003, -0.24, 0.24),
          );
          onHover(-1);
          invalidate();
          return;
        }
      }
      if (!seat) {
        const i = pick(e);
        onHover(i);
        el.style.cursor =
          i < 0 ? "grab" : status[i] === "Taken" ? "not-allowed" : "pointer";
      }
    }
    function up(e: PointerEvent) {
      if (!start || !e.isPrimary) return;
      start = null;
      if (!drag && !seat) {
        const i = pick(e);
        if (i >= 0) onSelect(i);
      }
    }
    function leave() {
      onHover(-1);
    }
    function cancel() {
      start = null;
    }
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", cancel);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", cancel);
    };
  }, [camera, flight, gl, invalidate, onHover, onSelect, rows, seat, status]);
  return (
    <>
      <PerspectiveCamera makeDefault fov={47} near={0.025} far={70} />
      <Lighting />
      <primitive object={hall} />
      <primitive object={rows.group} />
      <mesh position={[0, screen.y, 0]}>
        <planeGeometry args={[screen.width, screen.height]} />
        <meshBasicMaterial map={movie.texture} />
      </mesh>
    </>
  );
}
export default function Viewer(props: Props) {
  return (
    <Canvas
      className="touch-none"
      flat
      dpr={[1, 1.5]}
      frameloop="demand"
      gl={{ antialias: true }}
    >
      <Scene {...props} />
    </Canvas>
  );
}

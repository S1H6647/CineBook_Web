import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { screen, seats } from "./layout-data";
function falloff(shadow = false) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const data = ctx.createImageData(128, 256);
  for (let i = 0; i < 128 * 256; i++) {
    const x = (i % 128) / 64 - 1,
      y = Math.abs(Math.floor(i / 128) / 128 - 1);
    data.data[i * 4 + 3] =
      255 *
      (shadow
        ? Math.min(1, 3 * Math.max(0, 1 - x * x - y * y))
        : Math.exp(-3 * (x / (0.14 + y)) ** 2) * (1 - y) ** 1.25);
  }
  ctx.putImageData(data, 0, 0);
  const texture = new T.CanvasTexture(canvas);
  const mat = new T.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  });
  if (!shadow) {
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = "#ffddbe";
    ctx.fillRect(0, 0, 128, 256);
    texture.colorSpace = T.SRGBColorSpace;
    mat.blending = T.AdditiveBlending;
  }
  return mat;
}
export function room() {
  const group = new T.Group();
  const boxes: T.BufferGeometry[] = [],
    strips: T.BufferGeometry[] = [];
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: string,
    lit = false,
  ) {
    const g = new T.BoxGeometry(w, h, d).translate(x, y, z);
    const rgb = new T.Color(color).toArray();
    g.setAttribute(
      "color",
      new T.Float32BufferAttribute(Array(24).fill(rgb).flat(), 3),
    );
    (lit ? strips : boxes).push(g);
  }
  box(0, -0.1, 10, 14, 0.2, 22, "#080710");
  box(0, 4, -0.46, 14, 10, 0.6, "#090812");
  box(0, screen.y, -0.08, 9, 4.1, 0.14, "#030304");
  box(0, 0.31, 0.85, 12, 0.62, 2.2, "#0e0e18");
  const fan = falloff(),
    shadow = falloff(true);
  const plane = new T.PlaneGeometry();
  function patch(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    side = 0,
  ) {
    const mesh = new T.Mesh(plane, fan);
    if (side && z < 0) side = 0;
    mesh.rotation.set(0, (-side * Math.PI) / 2, 0);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, 1);
    group.add(mesh);
  }
  for (let i = 0; i < 8; i++) {
    const z = 6 + i * 1.25,
      y = i * 0.22;
    box(0, y - 1, z, 13.6, 2, 1.25, "#100c0d");
    box(0, y + 0.002, z - 0.6, 13.55, 0.012, 0.026, "#d8b58a", true);
  }
  for (const side of [-1, 1]) {
    box(side * 6.93, 4, 10, 0.24, 9, 22, "#0f0c12");
    for (let j = 0; j < 20; j++)
      box(side * 6.8, 3.52, j + 0.5, 0.18, 6.96, 0.97, "#191519");
    for (let j = 0; j < 6; j++) {
      const z = 1.5 + 3 * j,
        y = 3.42 + j * 0.29;
      patch(side * 6.699, y, z, 1.62, 4.75, side);
      box(side * 6.66, y, z, 0.102, 0.25, 0.14, "#fff1dd", true);
    }
    patch(side * 5.36, 3.48, -0.13, 1.44, 4.55, side);
    box(side * 5.36, 3.48, -0.08, 0.14, 0.22, 0.08, "#fff3d9", true);
  }
  const shadows = new T.InstancedMesh(plane, shadow, seats.length);
  seats.forEach((s, i) =>
    shadows.setMatrixAt(
      i,
      new T.Matrix4()
        .makeRotationX(-Math.PI / 2)
        .scale(new T.Vector3(1.04, 1.23, 1))
        .setPosition(s.x, s.y + 0.008, s.z),
    ),
  );
  group.add(
    shadows,
    new T.Mesh(
      mergeGeometries(boxes),
      new T.MeshLambertMaterial({ vertexColors: true }),
    ),
    new T.Mesh(
      mergeGeometries(strips),
      new T.MeshBasicMaterial({ vertexColors: true }),
    ),
  );
  return group;
}
export function Lighting() {
  return (
    <>
      <color attach="background" args={["#05040a"]} />
      <hemisphereLight args={["#ffe9e3", "#302339", 0.68]} />
      <directionalLight
        position={[3, 6, -4]}
        intensity={2.55}
        color="#ffdbba"
      />
      <directionalLight
        position={[-4, 4, -3]}
        intensity={1.35}
        color="#ffddd2"
      />
      <pointLight position={[0, 4, 1]} intensity={55} color="#7b99ff" />
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 7.2, 6]}>
        <planeGeometry args={[14, 22]} />
        <meshBasicMaterial color="#0a0911" />
      </mesh>
    </>
  );
}

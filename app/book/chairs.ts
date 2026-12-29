import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { seats, colors, Status } from "./layout-data";
export function chairs() {
  const group = new T.Group();
  // A fine grain breaks up the specular highlights on the padded leather.
  const pixels = new Uint8Array(128 * 128 * 4);
  for (let i = 0; i < pixels.length; i += 4) {
    pixels[i + 1] = 175 + Math.floor(80 * Math.random());
    pixels[i + 3] = 255;
  }
  const grain = new T.DataTexture(pixels, 128, 128);
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  grain.repeat.set(2, 2);
  grain.needsUpdate = true;
  const leather = new T.MeshStandardMaterial({
    roughnessMap: grain,
    roughness: 0.38,
  });
  const plastic = new T.MeshStandardMaterial({
    color: 0x161115,
    roughness: 0.42,
  });
  const parts: T.InstancedMesh[] = [];
  function part(
    g: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
    tilt = 0,
    material: T.Material = leather,
  ) {
    const mesh = new T.InstancedMesh(g, material, seats.length);
    const transform = new T.Object3D();
    seats.forEach((s, i) => {
      transform.position.set(s.x + x, s.y + y, s.z + z);
      transform.rotation.x = tilt;
      transform.updateMatrix();
      mesh.setMatrixAt(i, transform.matrix);
    });
    if (material === leather) parts.push(mesh);
    group.add(mesh);
    return mesh;
  }
  const pad = (w: number, h: number, d: number, r: number) =>
    new RoundedBoxGeometry(w, h, d, w >= 0.42 ? 2 : 1, r);
  part(pad(0.54, 0.34, 0.57, 0.035), 0, 0.19, 0, 0, plastic);
  part(pad(0.55, 0.15, 0.6, 0.07), 0, 0.425, -0.09);
  part(pad(0.55, 0.78, 0.205, 0.084), 0, 0.67, 0.26, 0.11);
  part(pad(0.42, 0.11, 0.14, 0.052), 0, 1.044, 0.3, 0.11);
  part(pad(0.456, 0.3, 0.085, 0.04), 0, 0.69, 0.145, 0.11);
  part(pad(0.48, 0.19, 0.13, 0.06), 0, 0.934, 0.17, 0.11);
  for (const side of [-1, 1]) {
    part(pad(0.091, 0.49, 0.67, 0.035), side * 0.319, 0.31, -0.012, 0, plastic);
    part(pad(0.101, 0.083, 0.69, 0.04), side * 0.319, 0.575, -0.02, 0, plastic);
    part(
      new T.TorusGeometry(0.032, 0.006, 6, 20),
      side * 0.319,
      0.617,
      -0.28,
      Math.PI / 2,
      plastic,
    );
  }
  const hit = part(
    new T.BoxGeometry(0.747, 1.09, 0.82),
    0,
    0.55,
    0.01,
    0,
    new T.MeshBasicMaterial({ visible: false }),
  );
  function paint(status: Status[], hover: number) {
    for (const mesh of parts) {
      status.forEach((state, i) =>
        mesh.setColorAt(
          i,
          new T.Color(colors[state]).multiplyScalar(
            i === hover && state === "Free" ? 1.95 : 1,
          ),
        ),
      );
      mesh.instanceColor!.needsUpdate = true;
    }
  }
  return { group, paint, hit };
}

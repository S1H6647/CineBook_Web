import { PerspectiveCamera, Vector3 as V, MathUtils } from "three";
import { Seat, screen } from "./layout-data";
const ease = (t: number) => MathUtils.smootherstep(t, 0, 1);
export function controller(intro: boolean) {
  let last: Seat | null | undefined,
    elapsed = 0,
    first = true;
  const from = new V(),
    aimFrom = new V(),
    aim = new V(),
    end = new V(),
    target = new V(),
    work = new V();
  let startFov = 47;
  const look = { x: 0, y: 0 };
  function update(
    cam: PerspectiveCamera,
    seat: Seat | null,
    dt: number,
    reduced: boolean,
  ) {
    const aspect = cam.aspect;
    const wide = Math.max(0, 1.6 / aspect - 1);
    const fov = Math.min(95, (seat ? 47 : 44) + wide * 24);
    const back = Math.max(
      0,
      6 / (aspect * Math.tan((fov * Math.PI) / 360)) - 8,
    );
    end.set(0, 7.35 + back * 0.53, 23 + back);
    target.set(0, 1.18, 8.3);
    if (last !== seat) {
      elapsed = 0;
      look.x = look.y = 0;
      if (seat && last !== undefined) first = false;
      if (first && intro && !seat) {
        cam.position.set(0, 15, 12);
        aim.set(0, 0, 9.9);
      } else if (first) elapsed = 4;
      from.copy(cam.position);
      if (!first)
        cam
          .getWorldDirection(aimFrom)
          .multiplyScalar(aim.distanceTo(from))
          .add(from);
      else aimFrom.copy(aim);
      startFov = cam.fov;
      last = seat;
    }
    elapsed += reduced ? 4 : dt;
    let duration = first ? 1.8 : 1.7;
    if (seat) {
      duration = 2.85;
      const { x, y, z } = seat,
        a = ease(elapsed / 1.3),
        b = ease((elapsed - 1.65) / 1.2);
      end.set(x + Math.sign(x) * 0.82, y + 1.76, z + 1.72);
      target.set(x, y + 0.91, z + 0.26);
      cam.position.lerpVectors(from, end, a);
      cam.position.y += Math.sin(a * Math.PI) * 1.12;
      aim.lerpVectors(aimFrom, target, a);
      if (b > 0) {
        cam.position.lerp(work.set(x, y + 1.16, z - 0.1), b);
        cam.position.y += 0.32 * Math.sin(Math.PI * b);
        aim.lerp(work.set(0, screen.y - 0.26, 0), b);
      }
    } else {
      const t = ease(elapsed / duration);
      cam.position.lerpVectors(from, end, t);
      if (!first) cam.position.y += Math.sin(t * Math.PI) * 1.75;
      else cam.position.z += Math.sin(t * Math.PI) * 1.3;
      aim.lerpVectors(aimFrom, target, t);
    }
    cam.fov = MathUtils.lerp(startFov, fov, ease(elapsed / 1.25));
    cam.updateProjectionMatrix();
    cam.lookAt(aim);
    if (elapsed >= duration) {
      first = false;
      cam.rotation.reorder("YXZ");
      cam.rotation.y += look.x;
      cam.rotation.x += look.y;
      return false;
    }
    return true;
  }
  return {
    update,
    look,
    rotate(x: number, y: number) {
      look.x = x;
      look.y = y;
    },
  };
}

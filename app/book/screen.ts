import { CanvasTexture, SRGBColorSpace } from "three";
export function projection() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 440;
  const c = canvas.getContext("2d")!;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  function draw(t: number, title: string) {
    const sky = c.createLinearGradient(0, 0, 0, 440);
    ["#02061b", "#12265f", "#435080", "#fa936a", "#101c40", "#03071c"].forEach(
      (color, i) => sky.addColorStop([0, 0.41, 0.62, 0.735, 0.74, 1][i], color),
    );
    c.fillStyle = sky;
    c.fillRect(0, 0, 1024, 440);
    c.fillStyle = "#fff9dd";
    c.beginPath();
    c.arc(800, 98, 29, 0, 7);
    c.fill();
    for (let i = 1; i < 430; i++) {
      c.globalAlpha = 0.2 + (i % 9) * 0.075;
      c.fillRect((i * 271) % 1024, (i * i * 17 + i * 39) % 293, 1 + (i % 2), 1);
      c.globalAlpha = 0.12;
      c.fillRect((i * 181) % 1024, 327 + ((i * 13) % 113), i % 120, 1);
    }
    c.globalAlpha = 1;
    c.fillStyle = "#05040c";
    c.fill(
      new Path2D(
        "M0 295L165 282L189 290L201 149H224L236 295L303 319L362 440H0Z M192 149L212 128L233 149Z",
      ),
    );
    c.save();
    c.translate(212, 157);
    c.rotate(0.85 * Math.sin(t * 0.63));
    const beam = c.createLinearGradient(0, 0, 830, 0);
    beam.addColorStop(0, "#fff9ddde");
    beam.addColorStop(1, "#fff9dd00");
    c.fillStyle = beam;
    c.fill(new Path2D("M0 0L840 -109L840 109Z"));
    c.restore();
    c.fillStyle = "#fff9db";
    c.fillRect(206, 151, 13, 12);
    const fade = Math.max(0, Math.min(1, 1.7 * Math.sin(t * 0.67 - 1)));
    c.fillStyle = "rgba(0,0,0," + fade * 0.5 + ")";
    c.fillRect(0, 0, 1024, 440);
    c.globalAlpha = fade;
    c.textAlign = "center";
    c.fillStyle = "white";
    c.font = "bold 62px sans-serif";
    c.fillText(title.toUpperCase(), 512, 226, 895);
    c.font = "20px sans-serif";
    c.fillText("In cinemas now", 512, 274);
    c.globalAlpha = 1;
    texture.needsUpdate = true;
  }
  return { texture, draw };
}

export const seats = Array.from({ length: 96 }, (_, i) => {
  const r = Math.floor(i / 12),
    n = (i % 12) + 1,
    row = "ABCDEFGH"[r];
  return {
    i,
    row,
    n,
    id: row + n,
    x: (n - 6.5) * 0.76 + (n <= 6 ? -0.55 : 0.55),
    y: r * 0.22,
    z: 6 + r * 1.25,
    label: "Row " + row + " · Seat " + n,
  };
});
export type Seat = (typeof seats)[number];
export const taken = (s: Seat, seed: number) =>
  ![0, 68, 95].includes(s.i) &&
  (s.i * 37 + seed * 19 + Math.floor(s.i / 12) * 7) % 101 < 22;
export const colors = { Free: "#A51021", Taken: "#302825", Yours: "#55D9F5" };
export type Status = keyof typeof colors;
export const screen = { width: 8.6, height: 3.7, y: 3.6 };

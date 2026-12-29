import { useEffect, useRef } from "react";
import type { Show } from "../shows";
import type { Seat } from "./layout-data";
export default function Ticket({
  show,
  seat,
  price,
  done,
}: {
  show: Show;
  seat: Seat;
  price: string;
  done: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label="Demo ticket"
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        done();
      }}
      className="m-auto w-[min(94vw,560px)] select-none rounded-2xl bg-[#faf3e7] text-[#251e18] backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex">
        <div className="flex-1 p-4 sm:p-6">
          <p className="text-xs">Demo · Not valid for entry</p>
          <h2 className="mt-2 text-xl font-medium">{show.title}</h2>
          <dl className="my-4 grid grid-cols-3 gap-y-4 text-xs sm:text-sm">
            {Object.entries({
              Date: show.date,
              Time: show.time,
              Hall: show.hall,
              Row: seat.row,
              Seat: seat.n,
              Price: price,
            }).map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] opacity-70">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <button
            className="float-right rounded-full bg-accent px-6 text-sm"
            onClick={done}
          >
            Done
          </button>
        </div>
        <div className="flex w-[28%] flex-col items-center justify-center gap-4 border-l border-dashed border-black/40 p-2 text-xs">
          <div className="grid aspect-square w-full place-items-center border-4 border-double bg-[repeating-linear-gradient(45deg,#0001_0_4px,transparent_4px_8px)] font-medium">
            SAMPLE
          </div>
          CB-{show.seed + 1}-{seat.id}
        </div>
      </div>
    </dialog>
  );
}

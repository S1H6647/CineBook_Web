"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Component,
  ReactNode,
  useState,
  useCallback,
  useMemo,
  useEffect,
  useRef,
} from "react";
import type { Show } from "../shows";
import { Seat, colors, seats, taken, Status } from "./layout-data";
import Ticket from "./ticket";
const Viewer = dynamic(() => import("./viewer"), {
  ssr: false,
  loading: () => (
    <p className="grid h-full place-items-center">Lighting the auditorium…</p>
  ),
});
class Boundary extends Component<{ children: ReactNode; fail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
const pill = "rounded-full bg-elevated/80 px-4 hover:bg-white/20";
export default function Booking({ show }: { show: Show }) {
  const [map, setMap] = useState(false),
    [failed, setFailed] = useState(false),
    [seat, select] = useState<Seat | null>(null),
    [hover, focus] = useState(-1),
    [mine, save] = useState<number[]>([]),
    [ticket, open] = useState(false),
    [reset, setReset] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const fail = useCallback(() => {
    setFailed(true);
    setMap(true);
  }, []);
  const pick = useCallback(
    (i: number) => {
      if (seats[i] && !taken(seats[i], show.seed)) {
        select(seats[i]);
        focus(-1);
      }
    },
    [show.seed],
  );
  const status = useMemo(
    () =>
      seats.map<Status>((s) =>
        taken(s, show.seed)
          ? "Taken"
          : mine.includes(s.i) || s === seat
            ? "Yours"
            : "Free",
      ),
    [seat, show.seed, mine],
  );
  useEffect(() => {
    function exit(e: KeyboardEvent) {
      if (e.key === "Escape" && !ticket && seat) change();
    }
    window.addEventListener("keydown", exit);
    return () => window.removeEventListener("keydown", exit);
  }, [ticket, seat]);
  const price = "NPR " + show.price;
  const active = seat ?? seats[hover];
  function change() {
    select(null);
    focus(-1);
    requestAnimationFrame(() => stage.current?.focus());
  }
  return (
    <main className="relative h-dvh overflow-hidden bg-base text-xs [--action:#55d9f5] [&_button]:min-h-11 [&_button]:cursor-pointer [&_button:focus-visible]:outline-accent">
      <div
        className={map ? "invisible absolute inset-0" : "absolute inset-0"}
        aria-hidden
      >
        <Boundary fail={fail}>
          <Viewer
            paused={map}
            {...{ seat, status, hover, reset, fail }}
            title={show.title}
            onHover={focus}
            onSelect={pick}
          />
        </Boundary>
      </div>
      <header className="pointer-events-none absolute inset-x-0 top-0 flex justify-between gap-2 bg-gradient-to-b from-black/85 to-transparent p-4 pb-10 sm:p-6 sm:pb-10">
        <div>
          <Link
            className="pointer-events-auto text-sm font-medium tracking-[.24em] sm:text-xl"
            href="/"
          >
            CINEBOOK
          </Link>
          <p>{show.venue}</p>
          <p className="text-muted">Demo · Approximate view</p>
        </div>
        <div className="text-right">
          <h1 className="text-[16px] text-ink font-medium sm:text-2xl">
            {show.title}
          </h1>
          <p>
            {show.date} · {show.time} · {show.hall} · Recliner
          </p>
        </div>
      </header>
      <div
        ref={stage}
        role="group"
        aria-label="Auditorium. Use arrow keys to explore seats, Enter to preview and Escape to return."
        tabIndex={map ? -1 : 0}
        className="pointer-events-none absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        onKeyDown={(e) => {
          if (ticket || seat || map) return;
          const delta = (
            {
              ArrowDown: 12,
              ArrowUp: -12,
              ArrowLeft: -1,
              ArrowRight: 1,
            } as Record<string, number>
          )[e.key];
          if (delta) {
            e.preventDefault();
            focus(hover < 0 ? 0 : Math.max(0, Math.min(95, hover + delta)));
          }
          if (e.key === "Enter") pick(hover);
        }}
      />
      {map && (
        <section className="absolute inset-x-0 top-28 bottom-44 overflow-auto px-2 sm:bottom-32">
          <div className="mx-auto w-max text-center">
            {failed && <p role="alert">3D unavailable · Choose a seat below</p>}
            <p className="mb-5 border-b border-accent py-2 tracking-widest">
              SCREEN
            </p>
            <div className="grid grid-cols-[repeat(12,max-content)] gap-1">
              {seats.map((s) => (
                <button
                  key={s.id}
                  aria-label={s.label + " " + status[s.i]}
                  aria-pressed={seat === s}
                  disabled={status[s.i] === "Taken"}
                  style={{ background: colors[status[s.i]] }}
                  className={
                    "w-11 rounded-lg disabled:line-through " +
                    (s.n === 6 ? "mr-4 " : "") +
                    (status[s.i] === "Yours" ? "text-black " : "") +
                    (seat === s ? "ring-2 ring-accent" : "")
                  }
                  onFocus={() => focus(s.i)}
                  onMouseEnter={() => focus(s.i)}
                  onClick={() => pick(s.i)}
                >
                  {s.id}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
      <footer className="absolute inset-x-0 bottom-0 mx-auto w-[96%] max-w-4xl pb-[max(1rem,env(safe-area-inset-bottom))] sm:w-[68%]">
        <div className="mb-1 flex justify-end gap-2 sm:fixed sm:right-4 sm:top-24 sm:flex-col">
          {!map && (
            <button className={pill} onClick={() => setReset((v) => v + 1)}>
              Reset view
            </button>
          )}
          {!failed && (
            <button
              className={pill}
              onClick={() => {
                setMap(!map);
                focus(-1);
              }}
            >
              {map ? "3D" : "2D"} view
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#100e11]/90 px-4 py-3 backdrop-blur-md sm:px-6">
          <div aria-live="polite">
            <h2 className="text-[16px] text-ink font-medium">
              {active?.label ?? "Pick your seat"}
            </h2>
            <p className="text-stone-300">
              {seat
                ? (map ? "Selected seat" : "Your view of the screen") +
                  " · " +
                  price
                : active
                  ? status[active.i] + " · " + price
                  : map
                    ? "Choose an available seat"
                    : "Click a free seat · Drag to look around · Use arrow keys and Enter"}
            </p>
          </div>
          {seat ? (
            <div className="flex gap-2">
              <button className={pill} onClick={change}>
                Change seat
              </button>
              <button
                className="rounded-full bg-(--action) px-4 font-medium text-[14px] text-accent-on max-sm:text-xs"
                disabled={ticket}
                onClick={() => open(true)}
              >
                Preview demo ticket
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              {Object.entries(colors).map(([name, color]) => (
                <span key={name}>
                  <i
                    className="mr-1 inline-block size-2 rounded-xs"
                    style={{ background: color }}
                  />
                  {name}
                </span>
              ))}
            </div>
          )}
        </div>
      </footer>
      {ticket && seat && (
        <Ticket
          {...{ show, seat, price }}
          done={() => {
            save((v) => (v.includes(seat.i) ? v : [...v, seat.i]));
            open(false);
            setMap(failed);
            change();
          }}
        />
      )}
    </main>
  );
}

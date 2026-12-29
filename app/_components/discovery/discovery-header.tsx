"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { clearDemoUser, getDemoUser } from "../../_lib/demo-session";
import { SearchIcon } from "./icons";

type Props = {
  onOpenSearch: () => void;
  searchDisabled?: boolean;
};

export function DiscoveryHeader({ onOpenSearch, searchDisabled = false }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEmail(getDemoUser()));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <header className="disc-header" data-scrolled={scrolled}>
      <div className="disc-container flex h-full items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            className="disc-brand shrink-0"
            aria-label="CineBook home"
          >
            <Image src="/logo.png" alt="" width={60} height={62} priority className="h-[30px] w-auto sm:h-[32px]" />
            <span className="text-[11px] font-medium tracking-[0.24em] text-ink sm:text-xs">
              CINEBOOK
            </span>
          </Link>

          <Link href="#now-showing" className="disc-nav-link hidden md:inline-flex">
            Now showing
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            className="disc-header-action"
            aria-label="Search films"
            onClick={onOpenSearch}
            disabled={searchDisabled}
          >
            <SearchIcon className="size-[18px]" />
            <span className="hidden sm:inline">Search</span>
          </button>

          {email ? (
            <button
              type="button"
              className="disc-header-action"
              title={email}
              aria-label={`Sign out ${email}`}
              onClick={() => {
                clearDemoUser();
                setEmail(null);
              }}
            >
              Sign out
            </button>
          ) : (
            <Link href="/login" className="disc-header-action">
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

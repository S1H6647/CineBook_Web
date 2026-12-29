"use client";

import { forwardRef, useId, useState } from "react";

type IconName = "name" | "email" | "lock";

const iconClass = "size-[18px] shrink-0 text-[#8C96AA]";
const inputClass =
  "h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#F5F7FA] outline-none placeholder:text-[#7E899D] disabled:opacity-60";

function FieldIcon({ name, off = false }: { name: IconName | "eye"; off?: boolean }) {
  const shared = {
    className: iconClass,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "email") {
    return (
      <svg {...shared}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7.5 8 5.5 8-5.5" />
      </svg>
    );
  }
  if (name === "name") {
    return (
      <svg {...shared}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
      </svg>
    );
  }
  if (name === "lock") {
    return (
      <svg {...shared}>
        <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
        <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" />
      </svg>
    );
  }
  return (
    <svg {...shared}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="m4 4 16 16" />}
    </svg>
  );
}

export type AuthInputProps = Omit<React.ComponentProps<"input">, "type"> & {
  label: string;
  type?: "text" | "email" | "password";
  icon: IconName;
  error?: string;
  hint?: string;
  /** Content aligned to the right of the label row (e.g. "Forgot password?"). */
  labelAction?: React.ReactNode;
};

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  function AuthInput(
    { label, type = "text", icon, error, hint, labelAction, id: idProp, ...props },
    ref,
  ) {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;
    const [visible, setVisible] = useState(false);
    const revealable = type === "password";
    const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;

    return (
      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label htmlFor={id} className="text-sm font-medium leading-5 text-[#F5F7FA]">
            {label}
          </label>
          {labelAction}
        </div>
        <div
          className={`flex h-[52px] items-center gap-3 rounded-xl border bg-[#191D29] transition-[border-color,box-shadow] duration-200 focus-within:ring-2 ${
            revealable ? "pl-3.5 pr-1" : "px-3.5"
          } ${
            error
              ? "border-[#FF9C9C]/70 focus-within:border-[#FF9C9C] focus-within:ring-[#FF9C9C]/25"
              : "border-[#68738A]/75 hover:border-[#8B95AA] focus-within:border-[#53D9F5] focus-within:ring-[#53D9F5]/30"
          }`}
        >
          <FieldIcon name={icon} />
          <input
            ref={ref}
            id={id}
            type={revealable ? (visible ? "text" : "password") : type}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={inputClass}
            {...props}
          />
          {revealable && (
            <button
              type="button"
              onClick={() => setVisible((value) => !value)}
              aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
              className="flex size-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#53D9F5]"
            >
              <FieldIcon name="eye" off={visible} />
            </button>
          )}
        </div>
        {hint && (
          <p id={hintId} className="mt-2 text-[13px] leading-[1.45] text-[#A1A8B8]">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} role="alert" className="mt-2 text-[13px] leading-[1.4] text-[#FF9C9C]">
            {error}
          </p>
        )}
      </div>
    );
  },
);

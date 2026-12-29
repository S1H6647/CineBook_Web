import type { ComponentProps, ReactNode } from "react";

export const authFocusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#53D9F5]";

export const authInlineLink = `rounded-sm font-medium text-[#53D9F5] underline-offset-4 transition-colors duration-200 hover:text-[#7DE8FF] hover:underline ${authFocusRing}`;

function ArrowIcon() {
  return (
    <svg className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

type AuthButtonProps = ComponentProps<"button"> & {
  loading?: boolean;
  loadingLabel?: string;
  children: ReactNode;
};

export function AuthButton({
  loading = false,
  loadingLabel = "Please wait…",
  children,
  className = "",
  disabled,
  ...props
}: AuthButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`group inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#53D9F5] px-5 text-[16px] font-semibold text-[#080A10] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#7DE8FF] active:translate-y-0 disabled:cursor-wait disabled:translate-y-0 disabled:opacity-80 motion-reduce:transform-none motion-reduce:transition-none ${authFocusRing} ${className}`}
    >
      {loading ? (
        loadingLabel
      ) : (
        <>
          {children}
          <ArrowIcon />
        </>
      )}
    </button>
  );
}

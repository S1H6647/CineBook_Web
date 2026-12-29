"use client";

import { forwardRef, useId } from "react";

export type TextFieldProps = React.ComponentProps<"input"> & {
  label: string;
  error?: string;
  trailing?: React.ReactNode;
};

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField({ label, error, trailing, ...props }, ref) {
    const id = useId();
    const errorId = `${id}-error`;

    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={id} className="text-sm font-medium leading-5 text-ink">
          {label}
        </label>
        <div
          className={`flex h-11 items-center gap-2 rounded-md border bg-surface px-3.5 transition-colors ${
            error ? "border-danger" : "border-line focus-within:border-accent"
          }`}
        >
          <input
            ref={ref}
            id={id}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="h-full w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-disabled"
            {...props}
          />
          {trailing}
        </div>
        {error && (
          <p id={errorId} role="alert" className="text-xs leading-4 text-danger">
            {error}
          </p>
        )}
      </div>
    );
  },
);

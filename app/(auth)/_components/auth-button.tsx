type Variant = "primary" | "secondary";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-on shadow-[0_6px_18px_rgba(34,211,238,0.35)] hover:bg-accent-pressed",
  secondary:
    "border border-ink/35 text-ink hover:border-ink/60 hover:bg-elevated/40",
};

export function authButtonClass(variant: Variant = "primary", className = "") {
  return `inline-flex h-11 w-full items-center justify-center rounded-md px-5 text-base font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`;
}

export function AuthButton({
  variant = "primary",
  className,
  ...props
}: React.ComponentProps<"button"> & { variant?: Variant }) {
  return <button {...props} className={authButtonClass(variant, className)} />;
}

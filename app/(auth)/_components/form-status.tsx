export function FormStatus({
  tone = "success",
  children,
}: {
  tone?: "success" | "danger";
  children: React.ReactNode;
}) {
  if (tone === "danger") {
    return (
      <p
        role="alert"
        className="flex items-start gap-2 rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm leading-5 text-danger"
      >
        {children}
      </p>
    );
  }

  return (
    <p
      role="status"
      className="flex items-center gap-2 text-[10px] font-medium uppercase leading-[14px] tracking-[0.1em] text-success"
    >
      <span aria-hidden className="size-1.5 rounded-full bg-success" />
      {children}
    </p>
  );
}

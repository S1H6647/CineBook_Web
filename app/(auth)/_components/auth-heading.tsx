export function AuthHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="space-y-2">
      <h1 className="text-[32px] font-light leading-tight text-ink lg:text-4xl">{title}</h1>
      <p className="text-sm leading-5 text-muted">{subtitle}</p>
    </div>
  );
}

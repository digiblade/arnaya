type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "light";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
}: SectionHeaderProps) {
  const alignClass =
    align === "center"
      ? "mx-auto text-center items-center"
      : "text-left items-start";
  const colorClasses =
    tone === "light"
      ? {
          eyebrow: "text-emerald-100",
          title: "text-white",
          description: "text-emerald-100/90",
        }
      : {
          eyebrow: "text-leaf-600",
          title: "text-forest-900",
          description: "text-slate-800",
        };

  return (
    <header className={`mb-12 flex max-w-3xl flex-col gap-3 ${alignClass}`}>
      <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${colorClasses.eyebrow}`}>{eyebrow}</p>
      <h2 className={`text-balance text-3xl font-bold leading-tight sm:text-4xl ${colorClasses.title}`}>{title}</h2>
      {description ? (
        <p className={`max-w-prose text-lg leading-relaxed ${colorClasses.description}`}>{description}</p>
      ) : null}
    </header>
  );
}

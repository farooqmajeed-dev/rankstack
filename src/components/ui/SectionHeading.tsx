import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  id?: string;
  icon?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  id,
  icon,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      data-gsap="section-head"
      className={`mb-12 ${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--brand-cyan)] ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        {icon}
        <span>{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="text-3xl font-extrabold tracking-tight text-[var(--fg)] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  theme?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  showEyebrowRule?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  theme = "light",
  align = "left",
  className = "",
  showEyebrowRule = false,
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignClasses = align === "center" ? "text-center mx-auto" : "text-left";
  const eyebrowColor = isDark ? "text-gold" : "text-slate";
  const titleColor = isDark ? "text-pure-white" : "text-navy";
  const descColor = isDark ? "text-pure-white/80" : "text-slate";

  const headingSizeClasses =
    Heading === "h1"
      ? "text-[34px] leading-[1.18] md:text-[52px] md:leading-[1.15] tracking-[-0.01em]"
      : "text-[28px] leading-[1.24] md:text-[36px] md:leading-[1.22] tracking-[-0.007em]";

  return (
    <div className={`${alignClasses} ${className}`.trim()}>
      {eyebrow ? (
        <div
          className={`mb-4 flex items-center gap-4 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span
            className={`font-sans text-[12px] font-semibold uppercase tracking-[0.14em] ${eyebrowColor}`}
          >
            {eyebrow}
          </span>
          {showEyebrowRule ? (
            <span className="h-px w-12 bg-border" aria-hidden="true" />
          ) : null}
        </div>
      ) : null}

      <Heading
        className={`font-serif font-bold ${headingSizeClasses} ${titleColor}`}
      >
        {title}
      </Heading>

      {description ? (
        <p
          className={`mt-5 font-sans text-[16px] leading-[1.6] md:text-[18px] ${descColor}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

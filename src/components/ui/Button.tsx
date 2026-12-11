import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "gold";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type LinkButtonProps = BaseButtonProps & {
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = BaseButtonProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-navy text-pure-white border border-navy hover:bg-navy-soft hover:border-navy-soft uppercase tracking-[0.06em] font-semibold",
  secondary:
    "bg-pure-white text-navy border border-border hover:border-navy font-semibold",
  gold:
    "bg-gold text-navy border border-gold hover:bg-gold-tint hover:border-gold-tint uppercase tracking-[0.06em] font-semibold",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-[13px] leading-none",
  md: "px-6 py-3.5 text-[14px] leading-none",
  lg: "px-7 py-4 text-[14px] leading-none",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold whitespace-nowrap cursor-pointer";
  const classes = `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkProps } = rest;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<
    NativeButtonProps,
    keyof BaseButtonProps | "href"
  >;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}

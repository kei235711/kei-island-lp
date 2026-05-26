import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-gold bg-gold text-navy shadow-[0_18px_48px_rgba(201,169,97,0.28)] hover:bg-[#d7ba73]",
  secondary:
    "border-white/70 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-navy",
  ghost:
    "border-navy/15 bg-white text-navy hover:border-gold hover:text-navy hover:shadow-luxury"
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-5 text-sm",
  lg: "min-h-14 px-7 text-base"
};

const baseClassName =
  "inline-flex items-center justify-center gap-2 rounded-full border text-center font-semibold leading-tight transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-50";

type SharedProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type ButtonAsButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLinkProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const buttonClassName = cn(baseClassName, variants[variant], sizes[size], className);

  if ("href" in props) {
    const { href, ...anchorProps } = props as ButtonAsLinkProps;

    return (
      <Link href={href} className={buttonClassName} {...anchorProps}>
        {children}
        <span aria-hidden="true" className="text-lg leading-none">
          →
        </span>
      </Link>
    );
  }

  return (
    <button className={buttonClassName} {...(props as ButtonAsButtonProps)}>
      {children}
    </button>
  );
}

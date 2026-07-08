import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-secondary shadow-[0_1px_2px_rgba(0,11,38,0.08)] hover:shadow-[0_8px_24px_-8px_rgba(0,11,38,0.45)] hover:-translate-y-0.5",
  secondary:
    "bg-transparent text-primary border border-primary/20 hover:border-primary/40 hover:bg-primary/[0.03]",
  ghost:
    "bg-transparent text-primary hover:text-accent underline-offset-4 hover:underline px-0",
};

const sizeStyles: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: { md: "px-6 py-3 text-sm", lg: "px-8 py-4 text-base" },
  secondary: { md: "px-6 py-3 text-sm", lg: "px-8 py-4 text-base" },
  ghost: { md: "py-1 text-sm", lg: "py-1 text-base" },
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">;

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className"> & { href?: undefined };

type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[variant][size],
    className
  );

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ComponentPropsWithoutRef<"button">)}>
      {children}
    </button>
  );
}

import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight, LucideIcon } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white shadow-glow hover:bg-primary-600",
        secondary:
          "border border-secondary-200 bg-white text-secondary-900 hover:border-primary hover:text-primary dark:border-secondary-700 dark:bg-transparent dark:text-white dark:hover:border-primary-300",
        accent: "bg-accent text-white hover:bg-accent-600",
        ghost: "text-secondary-700 hover:text-primary dark:text-secondary-200",
      },
      size: {
        default: "px-6 py-3",
        sm: "px-4 py-2 text-xs",
        lg: "px-8 py-4 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
);

interface ButtonProps extends VariantProps<typeof buttonVariants> {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  children: React.ReactNode;
  icon?: LucideIcon | null;
  disabled?: boolean;
}

export function Button({
  href,
  onClick,
  type = "button",
  variant,
  size,
  className,
  children,
  icon: Icon = ArrowRight,
  disabled,
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  const content = (
    <>
      {children}
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {content}
    </button>
  );
}

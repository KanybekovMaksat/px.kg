import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-colors tap-highlight-none disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 select-none active:scale-[.99]",
  {
    variants: {
      variant: {
        brand: "bg-brand text-white hover:bg-brand-hover shadow-sm",
        dark: "bg-ink text-white hover:bg-ink/90",
        whatsapp: "bg-success text-white hover:bg-success-bright",
        soft: "bg-line-soft text-ink hover:bg-line",
        outline: "border border-line bg-white text-ink hover:bg-line-soft",
        ghost: "text-ink-500 hover:bg-line-soft",
        link: "text-brand hover:text-brand-hover underline-offset-4",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
      },
      size: {
        default: "h-11 px-5 text-[15px] rounded-2xl",
        lg: "h-14 px-6 text-[17px] rounded-2xl w-full",
        md: "h-[52px] px-5 text-base rounded-2xl w-full",
        sm: "h-9 px-4 text-sm rounded-xl",
        pill: "h-11 px-5 text-sm rounded-pill",
        icon: "h-11 w-11 rounded-2xl",
        iconRound: "h-11 w-11 rounded-pill",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-midnight disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-lime text-[#090B0F] font-semibold shadow-[0_10px_36px_rgba(198,241,53,0.22)] hover:bg-lime-hover active:bg-lime-active",
        lime: "bg-lime text-lime-ink font-semibold shadow-[0_10px_36px_rgba(198,241,53,0.22)] hover:bg-lime-hover hover:shadow-[0_12px_44px_rgba(198,241,53,0.32)] active:bg-lime-active",
        destructive: "bg-rose-600 text-white shadow-sm hover:bg-rose-700",
        outline: "border border-line bg-surface text-ink hover:border-cobalt/60 hover:bg-cobalt-surface hover:text-white",
        secondary: "border border-line bg-surface-elevated text-ink hover:border-cobalt/50 hover:bg-cobalt-surface",
        ghost: "text-ink-secondary hover:bg-surface-elevated hover:text-ink",
        link: "text-silver underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-3",
        sm: "h-9 rounded-lg px-4",
        lg: "h-12 rounded-xl px-6 text-[15px]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button, buttonVariants };
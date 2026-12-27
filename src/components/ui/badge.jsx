import * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = {
  default: "border-cobalt/40 bg-cobalt-surface text-[#D5D9DE]",
  lime: "border-lime/40 bg-lime/10 text-lime",
  secondary: "border-line bg-surface-elevated text-ink-secondary",
  outline: "border-line text-ink-secondary",
  destructive: "border-transparent bg-rose-600 text-white hover:bg-rose-700",
};

function Badge({ className, variant = "default", ...props }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] transition-colors",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
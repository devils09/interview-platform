import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary-500 text-white",
        secondary: "border-transparent bg-slate-100 text-slate-700",
        destructive: "border-transparent bg-danger-500 text-white",
        outline: "text-slate-700 border-slate-200",
        success: "border-transparent bg-success-50 text-success-600",
        warning: "border-transparent bg-warning-50 text-warning-500",
        danger: "border-transparent bg-danger-50 text-danger-500",
        info: "border-transparent bg-info-50 text-info-500",
        live: "border-transparent bg-success-500 text-white animate-pulse",
        tech: "border-transparent bg-blue-50 text-dept-tech",
        finance: "border-transparent bg-emerald-50 text-dept-finance",
        design: "border-transparent bg-amber-50 text-dept-design",
        management: "border-transparent bg-violet-50 text-dept-management",
        sales: "border-transparent bg-orange-50 text-dept-sales",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

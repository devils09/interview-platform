import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendDirection?: "up" | "down" | "neutral";
  icon?: React.ReactNode;
}

export function StatsCard({
  title,
  value,
  trend,
  trendDirection = "neutral",
  icon,
}: StatsCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          {icon && <div className="text-slate-400">{icon}</div>}
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <p className="text-3xl font-bold text-slate-900">{value}</p>
          {trend && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 text-xs font-medium",
                trendDirection === "up" && "text-success-600",
                trendDirection === "down" && "text-danger-500",
                trendDirection === "neutral" && "text-slate-500"
              )}
            >
              {trendDirection === "up" && <TrendingUp className="w-3 h-3" />}
              {trendDirection === "down" && (
                <TrendingDown className="w-3 h-3" />
              )}
              {trendDirection === "neutral" && <Minus className="w-3 h-3" />}
              {trend}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

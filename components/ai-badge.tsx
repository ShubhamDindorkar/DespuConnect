"use client";

import { Shield, AlertTriangle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type TrustLevel = "low" | "medium" | "flagged";

interface AIBadgeProps {
  level: TrustLevel;
  showIcon?: boolean;
  className?: string;
}

const trustConfig: Record<
  TrustLevel,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    colors: {
      bg: string;
      text: string;
      border: string;
    };
  }
> = {
  low: {
    label: "Low Risk",
    icon: CheckCircle,
    colors: {
      bg: "bg-emerald-50 dark:bg-emerald-950/20",
      text: "text-emerald-700 dark:text-emerald-400",
      border: "border-emerald-200 dark:border-emerald-800",
    },
  },
  medium: {
    label: "Medium Risk",
    icon: Shield,
    colors: {
      bg: "bg-amber-50 dark:bg-amber-950/20",
      text: "text-amber-700 dark:text-amber-400",
      border: "border-amber-200 dark:border-amber-800",
    },
  },
  flagged: {
    label: "Flagged",
    icon: AlertTriangle,
    colors: {
      bg: "bg-red-50 dark:bg-red-950/20",
      text: "text-red-700 dark:text-red-400",
      border: "border-red-200 dark:border-red-800",
    },
  },
};

export function AIBadge({ level, showIcon = true, className }: AIBadgeProps) {
  const config = trustConfig[level];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-subtext font-medium",
        config.colors.bg,
        config.colors.text,
        config.colors.border,
        className
      )}
      title={`AI Trust: ${config.label}`}
    >
      {showIcon && <Icon className="w-3.5 h-3.5" />}
      <span>{config.label}</span>
    </div>
  );
}



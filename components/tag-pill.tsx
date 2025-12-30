"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";

interface TagPillProps {
  label: string;
  href?: string;
  variant?: "default" | "active";
  className?: string;
}

export function TagPill({ label, href, variant = "default", className }: TagPillProps) {
  const baseStyles =
    "inline-flex items-center px-3 py-1 rounded-full text-subtext font-medium transition-all";

  const variantStyles = {
    default:
      "bg-light-border dark:bg-dark-border text-light-text dark:text-dark-text hover:bg-gray-200 dark:hover:bg-gray-700",
    active:
      "bg-light-accent dark:bg-dark-accent text-white hover:opacity-90",
  };

  const content = (
    <span className={cn(baseStyles, variantStyles[variant], className)}>
      {label}
    </span>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}



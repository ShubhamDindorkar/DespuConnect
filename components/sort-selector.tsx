"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type SortOption = "latest" | "trusted" | "discussed" | "recommended";

interface SortSelectorProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "latest", label: "Latest" },
  { value: "trusted", label: "Most Helpful" },
  { value: "discussed", label: "Most Discussed" },
  { value: "recommended", label: "Recommended" },
];

export function SortSelector({ value, onChange }: SortSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const currentLabel = sortOptions.find((opt) => opt.value === value)?.label || "Latest";

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-lg border",
          "bg-light-card dark:bg-dark-card",
          "border-light-border dark:border-dark-border",
          "text-body font-medium text-light-text dark:text-dark-text",
          "hover:bg-light-border dark:hover:bg-dark-border transition-colors"
        )}
      >
        <span>{currentLabel}</span>
        <ChevronDown
          className={cn(
            "w-4 h-4 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-2 left-0 z-20 w-48 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-lg">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2.5 text-body transition-colors",
                  "hover:bg-light-border dark:hover:bg-dark-border",
                  "first:rounded-t-lg last:rounded-b-lg",
                  value === option.value &&
                    "bg-light-accent/10 dark:bg-dark-accent/10 text-light-accent dark:text-dark-accent font-medium"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}


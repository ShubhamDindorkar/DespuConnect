"use client";

import { useState } from "react";
import { ChevronDown, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

type Subject = "all" | "computer-science" | "mathematics" | "physics" | "chemistry" | "biology" | "engineering" | "business" | "humanities";

interface SubjectSelectorProps {
  value: Subject;
  onChange: (value: Subject) => void;
}

const subjects: { value: Subject; label: string; icon?: string }[] = [
  { value: "all", label: "All Subjects" },
  { value: "computer-science", label: "Computer Science" },
  { value: "mathematics", label: "Mathematics" },
  { value: "physics", label: "Physics" },
  { value: "chemistry", label: "Chemistry" },
  { value: "biology", label: "Biology" },
  { value: "engineering", label: "Engineering" },
  { value: "business", label: "Business" },
  { value: "humanities", label: "Humanities" },
];

export function SubjectSelector({ value, onChange }: SubjectSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const currentLabel = subjects.find((subj) => subj.value === value)?.label || "All Subjects";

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
        <BookOpen className="w-4 h-4" />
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
          <div className="absolute top-full mt-2 left-0 z-20 w-56 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-lg max-h-96 overflow-y-auto">
            {subjects.map((subject) => (
              <button
                key={subject.value}
                onClick={() => {
                  onChange(subject.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2.5 text-body transition-colors",
                  "hover:bg-light-border dark:hover:bg-dark-border",
                  "first:rounded-t-lg last:rounded-b-lg",
                  value === subject.value &&
                    "bg-light-accent/10 dark:bg-dark-accent/10 text-light-accent dark:text-dark-accent font-medium"
                )}
              >
                {subject.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}



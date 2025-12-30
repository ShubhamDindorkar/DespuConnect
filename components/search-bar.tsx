"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function SearchBar() {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative w-full">
      <div
        className={cn(
          "flex items-center w-full px-4 py-2.5 rounded-lg border transition-all",
          "bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border",
          isFocused && "ring-2 ring-light-accent dark:ring-dark-accent border-light-accent dark:border-dark-accent"
        )}
      >
        <Search className="w-4 h-4 text-gray-400 mr-3 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search topics, subjects, or courses..."
          className="flex-1 bg-transparent outline-none text-body placeholder:text-gray-400"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        <kbd className="hidden sm:inline-flex items-center px-2 py-1 text-subtext font-medium text-gray-400 bg-light-border dark:bg-dark-border rounded border border-light-border dark:border-dark-border">
          ⌘K
        </kbd>
      </div>
    </div>
  );
}


"use client";

import Link from "next/link";
import { Search, Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { SearchBar } from "./search-bar";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-lg bg-light-accent dark:bg-dark-accent flex items-center justify-center">
              <span className="text-white text-sm font-medium">DC</span>
            </div>
            <span className="text-h3 font-medium text-light-text dark:text-dark-text group-hover:opacity-80 transition-opacity">
              DespuConnect
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <SearchBar />
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5 text-light-text dark:text-dark-text" />
              ) : (
                <Sun className="w-5 h-5 text-light-text dark:text-dark-text" />
              )}
            </button>

            {/* Mobile Search */}
            <button className="md:hidden p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors">
              <Search className="w-5 h-5" />
            </button>

            {/* Auth Button */}
            <Link
              href="/auth"
              className="px-4 py-2 rounded-lg bg-light-accent dark:bg-dark-accent text-white text-body font-medium hover:opacity-90 transition-opacity"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}



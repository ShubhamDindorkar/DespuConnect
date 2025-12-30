"use client";

import Link from "next/link";
import { Home, BookOpen, User, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", icon: Home, label: "Topics" },
    { href: "/subjects", icon: BookOpen, label: "Subjects" },
    { href: "/profile/me", icon: User, label: "Profile" },
    { href: "/admin", icon: Settings, label: "Admin" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card backdrop-blur-sm">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors",
                isActive
                  ? "text-light-accent dark:text-dark-accent"
                  : "text-gray-500 dark:text-gray-400"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-subtext">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}


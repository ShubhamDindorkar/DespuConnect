"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, type = "info", onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeStyles = {
    success: "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800",
    error: "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800",
    info: "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800",
  };

  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 z-50 p-4 rounded-lg border shadow-lg max-w-sm",
        typeStyles[type],
        "animate-in slide-in-from-bottom-4"
      )}
    >
      <div className="flex items-start gap-3">
        <p className="text-body text-light-text dark:text-dark-text flex-1">
          {message}
        </p>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}



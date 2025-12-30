"use client";

import { X } from "lucide-react";
import { AIInsightsPanel } from "./ai-insights-panel";
import { cn } from "@/lib/utils";

interface Pattern {
  type: "suspicious_links" | "repetitive_behavior" | "bot_like_posting";
  detected: boolean;
  confidence: "low" | "medium" | "high";
}

interface AIInsightsModalProps {
  isOpen: boolean;
  onClose: () => void;
  riskLevel: "low" | "medium" | "flagged";
  patterns: Pattern[];
  accountAge?: string;
  postingVelocity?: string;
}

export function AIInsightsModal({
  isOpen,
  onClose,
  riskLevel,
  patterns,
  accountAge,
  postingVelocity,
}: AIInsightsModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="fixed inset-x-4 bottom-4 z-50 md:hidden">
        <div className="max-h-[80vh] overflow-y-auto rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-lg">
          <div className="sticky top-0 flex items-center justify-between p-4 border-b border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            <h3 className="text-h3 font-medium text-light-text dark:text-dark-text">
              AI Insights
            </h3>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6">
            <AIInsightsPanel
              riskLevel={riskLevel}
              patterns={patterns}
              accountAge={accountAge}
              postingVelocity={postingVelocity}
            />
          </div>
        </div>
      </div>
    </>
  );
}



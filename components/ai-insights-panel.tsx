"use client";

import { Shield, AlertTriangle, TrendingUp, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Pattern {
  type: "suspicious_links" | "repetitive_behavior" | "bot_like_posting";
  detected: boolean;
  confidence: "low" | "medium" | "high";
}

interface AIInsightsPanelProps {
  riskLevel: "low" | "medium" | "flagged";
  patterns: Pattern[];
  accountAge?: string;
  postingVelocity?: string;
  className?: string;
}

export function AIInsightsPanel({
  riskLevel,
  patterns,
  accountAge,
  postingVelocity,
  className,
}: AIInsightsPanelProps) {
  const patternLabels: Record<Pattern["type"], string> = {
    suspicious_links: "Suspicious Links",
    repetitive_behavior: "Repetitive Behavior",
    bot_like_posting: "Bot-like Posting",
  };

  const confidenceColors = {
    low: "text-gray-500 dark:text-gray-400",
    medium: "text-amber-600 dark:text-amber-400",
    high: "text-red-600 dark:text-red-400",
  };

  return (
    <div
      className={cn(
        "p-6 rounded-lg border border-light-border dark:border-dark-border",
        "bg-light-card dark:bg-dark-card",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-light-accent dark:text-dark-accent" />
        <h3 className="text-h3 font-medium text-light-text dark:text-dark-text">
          AI Insights
        </h3>
      </div>

      {/* Risk Level */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-subtext text-gray-500 dark:text-gray-400">
            Trust Assessment
          </span>
          <span className="text-body font-medium text-light-text dark:text-dark-text capitalize">
            {riskLevel}
          </span>
        </div>
        <p className="text-body text-gray-600 dark:text-gray-400 mt-2">
          This content has been analyzed by our AI system for spam, inappropriate content, and community guidelines violations.
        </p>
      </div>

      {/* Detected Patterns */}
      {patterns.length > 0 && (
        <div className="mb-6">
          <h4 className="text-body font-medium text-light-text dark:text-dark-text mb-3">
            Detected Patterns
          </h4>
          <div className="space-y-2">
            {patterns.map((pattern, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-lg bg-light-bg dark:bg-dark-bg"
              >
                <div className="flex items-center gap-2">
                  {pattern.detected ? (
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <div className="w-4 h-4 rounded-full bg-emerald-500" />
                  )}
                  <span className="text-body text-light-text dark:text-dark-text">
                    {patternLabels[pattern.type]}
                  </span>
                </div>
                {pattern.detected && (
                  <span
                    className={cn(
                      "text-subtext font-medium capitalize",
                      confidenceColors[pattern.confidence]
                    )}
                  >
                    {pattern.confidence}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Behavior Summary (Admin View) */}
      {(accountAge || postingVelocity) && (
        <div className="pt-6 border-t border-light-border dark:border-dark-border">
          <h4 className="text-body font-medium text-light-text dark:text-dark-text mb-3">
            Behavior Summary
          </h4>
          <div className="space-y-3">
            {accountAge && (
              <div className="flex items-center gap-2 text-body text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                <span>Account Age: {accountAge}</span>
              </div>
            )}
            {postingVelocity && (
              <div className="flex items-center gap-2 text-body text-gray-600 dark:text-gray-400">
                <TrendingUp className="w-4 h-4" />
                <span>Posting Velocity: {postingVelocity}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tooltip-like explanation */}
      <div className="mt-6 pt-6 border-t border-light-border dark:border-dark-border">
        <p className="text-subtext text-gray-500 dark:text-gray-400">
          AI analysis helps maintain a safe and respectful environment for our university community. This is assistive intelligence, not automated moderation.
        </p>
      </div>
    </div>
  );
}


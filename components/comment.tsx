"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Reply } from "lucide-react";
import { cn } from "@/lib/utils";

interface Comment {
  id: string;
  author: {
    name: string;
    email: string;
    avatar?: string;
  };
  content: string;
  timeAgo: string;
  trustLevel?: "low" | "medium" | "flagged";
  replies?: Comment[];
}

interface CommentProps {
  comment: Comment;
  depth?: number;
}

export function Comment({ comment, depth = 0 }: CommentProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showReplyForm, setShowReplyForm] = useState(false);

  const hasReplies = comment.replies && comment.replies.length > 0;
  const maxDepth = 3;

  return (
    <div
      className={cn(
        "relative",
        depth > 0 && "ml-8 pl-4 border-l border-light-border dark:border-dark-border"
      )}
    >
      <article
        className={cn(
          "py-4",
          comment.trustLevel === "flagged" &&
            "pl-4 border-l-2 border-red-200 dark:border-red-800 bg-red-50/30 dark:bg-red-950/10 rounded-r-lg"
        )}
      >
        {/* Header */}
        <div className="flex items-start gap-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-light-accent dark:bg-dark-accent flex items-center justify-center flex-shrink-0">
            {comment.author.avatar ? (
              <img
                src={comment.author.avatar}
                alt={comment.author.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span className="text-white text-xs font-medium">
                {comment.author.name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-body font-medium text-light-text dark:text-dark-text">
                {comment.author.name}
              </span>
              <span className="text-subtext text-gray-500 dark:text-gray-400">
                {comment.timeAgo}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="ml-11">
          <p className="text-body text-light-text dark:text-dark-text whitespace-pre-wrap">
            {comment.content}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-4 mt-3">
            {depth < maxDepth && (
              <button
                onClick={() => setShowReplyForm(!showReplyForm)}
                className="flex items-center gap-1.5 text-subtext text-gray-500 dark:text-gray-400 hover:text-light-accent dark:hover:text-dark-accent transition-colors"
              >
                <Reply className="w-3.5 h-3.5" />
                <span>Reply</span>
              </button>
            )}
            {hasReplies && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-1.5 text-subtext text-gray-500 dark:text-gray-400 hover:text-light-accent dark:hover:text-dark-accent transition-colors"
              >
                {isExpanded ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>Collapse</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span>
                      {comment.replies?.length} {comment.replies?.length === 1 ? "reply" : "replies"}
                    </span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Reply Form */}
          {showReplyForm && (
            <div className="mt-4 p-4 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg">
              <textarea
                placeholder="Write a reply..."
                className="w-full min-h-[100px] p-3 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-body resize-none outline-none focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
              />
              <div className="flex items-center justify-end gap-2 mt-3">
                <button
                  onClick={() => setShowReplyForm(false)}
                  className="px-4 py-2 text-body text-gray-600 dark:text-gray-400 hover:text-light-text dark:hover:text-dark-text transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 rounded-lg bg-light-accent dark:bg-dark-accent text-white text-body font-medium hover:opacity-90 transition-opacity">
                  Post Reply
                </button>
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Replies */}
      {hasReplies && isExpanded && (
        <div className="mt-2 space-y-2">
          {comment.replies?.map((reply) => (
            <Comment key={reply.id} comment={reply} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}


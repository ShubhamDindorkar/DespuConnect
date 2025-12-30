"use client";

import Link from "next/link";
import { MessageCircle, Clock } from "lucide-react";
import { TagPill } from "./tag-pill";
import { cn } from "@/lib/utils";

interface PostCardProps {
  id: string;
  title: string;
  author: {
    name: string;
    avatar?: string;
    email: string;
  };
  timeAgo: string;
  subject?: string;
  tags: string[];
  trustLevel: "low" | "medium" | "flagged";
  commentCount: number;
  excerpt?: string;
}

export function PostCard({
  id,
  title,
  author,
  timeAgo,
  subject,
  tags,
  trustLevel,
  commentCount,
  excerpt,
}: PostCardProps) {
  return (
    <Link href={`/thread/${id}`}>
      <article
        className={cn(
          "group p-6 rounded-lg border border-light-border dark:border-dark-border",
          "bg-light-card dark:bg-dark-card",
          "hover:border-light-accent dark:hover:border-dark-accent",
          "transition-all duration-200",
          "hover:translate-y-[-2px]"
        )}
      >
        {/* Header */}
        <div className="flex items-start mb-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-full bg-light-accent dark:bg-dark-accent flex items-center justify-center flex-shrink-0">
              {author.avatar ? (
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="text-white text-sm font-medium">
                  {author.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-body font-medium text-light-text dark:text-dark-text truncate">
                  {author.name}
                </span>
                <span className="text-subtext text-gray-500 dark:text-gray-400">
                  {author.email}
                </span>
              </div>
              <div className="flex items-center gap-2 text-subtext text-gray-400 dark:text-gray-500">
                <Clock className="w-3.5 h-3.5" />
                <span>{timeAgo}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Subject Badge */}
        {subject && (
          <div className="mb-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-subtext font-medium bg-light-accent/10 dark:bg-dark-accent/10 text-light-accent dark:text-dark-accent">
              {subject}
            </span>
          </div>
        )}

        {/* Title */}
        <h2 className="text-h3 font-medium text-light-text dark:text-dark-text mb-2 group-hover:text-light-accent dark:group-hover:text-dark-accent transition-colors">
          {title}
        </h2>

        {/* Excerpt */}
        {excerpt && (
          <p className="text-body text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
            {excerpt}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            {tags.slice(0, 3).map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
            {tags.length > 3 && (
              <span className="text-subtext text-gray-400 dark:text-gray-500">
                +{tags.length - 3}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-subtext text-gray-400 dark:text-gray-500">
            <MessageCircle className="w-4 h-4" />
            <span>{commentCount}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}


"use client";

import { useState } from "react";
import NavbarCard from "@/components/navbar-card";
import { AIInsightsPanel } from "@/components/ai-insights-panel";
import { AIInsightsModal } from "@/components/ai-insights-modal";
import { Comment } from "@/components/comment";
import { TagPill } from "@/components/tag-pill";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data - in production, this would come from your database
const mockThread = {
  id: "1",
  title: "Understanding Binary Trees and Traversal Algorithms - CS 301",
  author: {
    name: "Sarah Chen",
    email: "sarah@university.edu",
    avatar: undefined,
  },
  timeAgo: "2 hours ago",
  subject: "Computer Science",
  tags: ["CS 301", "Data Structures", "Algorithms", "Study Group"],
  trustLevel: "low" as const,
  content: `I'm preparing for the CS 301 Data Structures exam next week and I'm struggling with understanding the different tree traversal algorithms. Can someone help explain the key differences?

## My Understanding So Far

**In-order traversal**: Left → Root → Right
- Used for binary search trees to get sorted order
- Example: For BST with values [4, 2, 6, 1, 3, 5, 7], in-order gives [1, 2, 3, 4, 5, 6, 7]

**Pre-order traversal**: Root → Left → Right
- Used to create a copy of the tree
- Root is processed first

**Post-order traversal**: Left → Right → Root
- Used to delete the tree
- Root is processed last

## Questions

1. When would you use each type in a real-world application?
2. What's the time complexity for each? I think it's O(n) for all, but want to confirm.
3. Can someone share practice problems or explain the recursive implementation?

Any help would be greatly appreciated!`,
  commentCount: 12,
  comments: [
    {
      id: "c1",
      author: {
        name: "Alex Rivera",
        email: "alex@university.edu",
      },
      content: "Great question! For time complexity, yes, all three traversals are O(n) where n is the number of nodes, since you visit each node exactly once.\n\nFor real-world applications:\n- **In-order**: Perfect for BST operations like finding kth smallest element\n- **Pre-order**: Useful for serialization and expression tree evaluation\n- **Post-order**: Common in expression trees for postfix notation evaluation\n\nI can share some practice problems from the textbook if you'd like!",
      timeAgo: "1 hour ago",
      trustLevel: "low" as const,
    },
    {
      id: "c2",
      author: {
        name: "Jordan Kim",
        email: "jordan@university.edu",
      },
      content: "Here's a simple recursive implementation for in-order traversal:\n\n```python\ndef inorder_traversal(root):\n    if root:\n        inorder_traversal(root.left)\n        print(root.val)\n        inorder_traversal(root.right)\n```\n\nThe key is the order of operations - left subtree first, then root, then right subtree.",
      timeAgo: "45 minutes ago",
      trustLevel: "low" as const,
      replies: [
        {
          id: "c2r1",
          author: {
            name: "Sarah Chen",
            email: "sarah@university.edu",
          },
          content: "That would be great! Hash tables are definitely one of the trickier topics. Thanks for offering to help!",
          timeAgo: "30 minutes ago",
          trustLevel: "low" as const,
        },
      ],
    },
    {
      id: "c3",
      author: {
        name: "SuspiciousUser",
        email: "spam@example.com",
      },
      content: "This is amazing! I have a guaranteed way to make money with AI. Click my link for exclusive access!",
      timeAgo: "20 minutes ago",
      trustLevel: "flagged" as const,
    },
  ],
  aiInsights: {
    riskLevel: "low" as const,
    patterns: [
      {
        type: "suspicious_links" as const,
        detected: false,
        confidence: "low" as const,
      },
      {
        type: "repetitive_behavior" as const,
        detected: false,
        confidence: "low" as const,
      },
      {
        type: "bot_like_posting" as const,
        detected: false,
        confidence: "low" as const,
      },
    ],
    accountAge: "2 years",
    postingVelocity: "Normal",
  },
};

export default function ThreadPage({ params }: { params: { id: string } }) {
  const thread = mockThread; // In production, fetch by params.id
  const [showAIModal, setShowAIModal] = useState(false);

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg relative">
      <div className="relative w-full pt-2">
        <NavbarCard />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Thread Header */}
            <article className="p-6 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
              <div className="flex items-start mb-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-light-accent dark:bg-dark-accent flex items-center justify-center flex-shrink-0">
                    {thread.author.avatar ? (
                      <img
                        src={thread.author.avatar}
                        alt={thread.author.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-white text-sm font-medium">
                        {thread.author.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-body font-medium text-light-text dark:text-dark-text">
                        {thread.author.name}
                      </span>
                      <span className="text-subtext text-gray-500 dark:text-gray-400">
                        {thread.author.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-subtext text-gray-400 dark:text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{thread.timeAgo}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subject Badge */}
              {thread.subject && (
                <div className="mb-3">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-md text-body font-medium bg-light-accent/10 dark:bg-dark-accent/10 text-light-accent dark:text-dark-accent">
                    {thread.subject}
                  </span>
                </div>
              )}

              <h1 className="text-h1 font-medium text-light-text dark:text-dark-text mb-4">
                {thread.title}
              </h1>

              <div className="flex items-center gap-2 mb-6 flex-wrap">
                {thread.tags.map((tag) => (
                  <TagPill key={tag} label={tag} />
                ))}
              </div>

              <div className="prose prose-sm max-w-none text-body text-light-text dark:text-dark-text whitespace-pre-wrap">
                {thread.content}
              </div>
            </article>

            {/* Comments Section */}
            <div className="p-6 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
              <div className="flex items-center gap-2 mb-6">
                <MessageCircle className="w-5 h-5 text-light-accent dark:text-dark-accent" />
                <h2 className="text-h2 font-medium text-light-text dark:text-dark-text">
                  {thread.commentCount} {thread.commentCount === 1 ? "Comment" : "Comments"}
                </h2>
              </div>

              {/* Comment Form */}
              <div className="mb-8 p-4 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg">
                <textarea
                  placeholder="Add a comment..."
                  className="w-full min-h-[120px] p-3 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-body resize-none outline-none focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
                />
                <div className="flex items-center justify-end gap-2 mt-3">
                  <button className="px-4 py-2 rounded-lg bg-light-accent dark:bg-dark-accent text-white text-body font-medium hover:opacity-90 transition-opacity">
                    Post Comment
                  </button>
                </div>
              </div>

              {/* Comments List */}
              <div className="space-y-4">
                {thread.comments.map((comment) => (
                  <Comment key={comment.id} comment={comment} />
                ))}
              </div>
            </div>
          </div>

          {/* AI Insights Panel - Sticky on Desktop, Hidden on Mobile */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="lg:sticky lg:top-20">
              <AIInsightsPanel
                riskLevel={thread.aiInsights.riskLevel}
                patterns={thread.aiInsights.patterns}
                accountAge={thread.aiInsights.accountAge}
                postingVelocity={thread.aiInsights.postingVelocity}
              />
            </div>
          </div>
        </div>

        {/* Mobile AI Insights Button */}
        <button
          onClick={() => setShowAIModal(true)}
          className="lg:hidden fixed bottom-20 right-4 p-4 rounded-full bg-light-accent dark:bg-dark-accent text-white shadow-lg hover:opacity-90 transition-opacity z-30"
          aria-label="View AI Insights"
        >
          <Shield className="w-6 h-6" />
        </button>

        {/* Mobile AI Insights Modal */}
        <AIInsightsModal
          isOpen={showAIModal}
          onClose={() => setShowAIModal(false)}
          riskLevel={thread.aiInsights.riskLevel}
          patterns={thread.aiInsights.patterns}
          accountAge={thread.aiInsights.accountAge}
          postingVelocity={thread.aiInsights.postingVelocity}
        />
      </main>
    </div>
  );
}


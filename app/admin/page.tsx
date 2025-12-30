"use client";

import NavbarCard from "@/components/navbar-card";
import { Shield, AlertTriangle, User, TrendingUp, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Mock data
const mockHighRiskPosts = [
  {
    id: "1",
    title: "Earn $5000/week working from home - no experience needed!",
    author: "WorkFromHome2024",
    email: "spam@example.com",
    timeAgo: "1 day ago",
    riskLevel: "flagged" as const,
    patterns: ["Suspicious Links", "Bot-like Posting"],
    confidence: "high" as const,
    accountAge: "2 days",
    postingVelocity: "Very High",
  },
  {
    id: "2",
    title: "Buy essay writing services - guaranteed A+ grades!",
    author: "EssayService",
    email: "essay@example.com",
    timeAgo: "3 days ago",
    riskLevel: "medium" as const,
    patterns: ["Repetitive Behavior", "Academic Integrity Violation"],
    confidence: "medium" as const,
    accountAge: "1 week",
    postingVelocity: "High",
  },
];

const mockNewUsers = [
  {
    id: "1",
    name: "NewUser123",
    email: "newuser@example.com",
    joinedAt: "2 hours ago",
    posts: 5,
    riskLevel: "medium" as const,
  },
  {
    id: "2",
    name: "SuspiciousUser",
    email: "suspicious@example.com",
    joinedAt: "1 day ago",
    posts: 15,
    riskLevel: "flagged" as const,
  },
];

type Filter = "high-risk" | "new-users" | "activity-spikes";

export default function AdminPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("high-risk");

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg relative">
      <div className="relative w-full pt-2">
        <NavbarCard />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-h1-lg font-medium text-light-text dark:text-dark-text mb-2">
            Admin Dashboard
          </h1>
          <p className="text-body text-gray-600 dark:text-gray-400">
            Monitor and manage content moderation for the university community
          </p>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="p-6 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              <span className="text-subtext text-gray-500 dark:text-gray-400">
                Flagged Posts
              </span>
            </div>
            <div className="text-h2 font-medium text-light-text dark:text-dark-text">
              12
            </div>
          </div>
          <div className="p-6 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span className="text-subtext text-gray-500 dark:text-gray-400">
                New Users
              </span>
            </div>
            <div className="text-h2 font-medium text-light-text dark:text-dark-text">
              48
            </div>
          </div>
          <div className="p-6 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="text-subtext text-gray-500 dark:text-gray-400">
                Activity Spikes
              </span>
            </div>
            <div className="text-h2 font-medium text-light-text dark:text-dark-text">
              3
            </div>
          </div>
          <div className="p-6 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-subtext text-gray-500 dark:text-gray-400">
                Trust Score
              </span>
            </div>
            <div className="text-h2 font-medium text-light-text dark:text-dark-text">
              94%
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setActiveFilter("high-risk")}
            className={cn(
              "px-4 py-2 rounded-lg text-body font-medium transition-colors",
              activeFilter === "high-risk"
                ? "bg-light-accent dark:bg-dark-accent text-white"
                : "bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:bg-light-border dark:hover:bg-dark-border"
            )}
          >
            High-Risk Posts
          </button>
          <button
            onClick={() => setActiveFilter("new-users")}
            className={cn(
              "px-4 py-2 rounded-lg text-body font-medium transition-colors",
              activeFilter === "new-users"
                ? "bg-light-accent dark:bg-dark-accent text-white"
                : "bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:bg-light-border dark:hover:bg-dark-border"
            )}
          >
            New Users
          </button>
          <button
            onClick={() => setActiveFilter("activity-spikes")}
            className={cn(
              "px-4 py-2 rounded-lg text-body font-medium transition-colors",
              activeFilter === "activity-spikes"
                ? "bg-light-accent dark:bg-dark-accent text-white"
                : "bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:bg-light-border dark:hover:bg-dark-border"
            )}
          >
            Activity Spikes
          </button>
        </div>

        {/* Data Table */}
        <div className="rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-light-bg dark:bg-dark-bg border-b border-light-border dark:border-dark-border">
                <tr>
                  {activeFilter === "high-risk" && (
                    <>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        Post
                      </th>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        Author
                      </th>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        Risk Level
                      </th>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        Patterns
                      </th>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        Actions
                      </th>
                    </>
                  )}
                  {activeFilter === "new-users" && (
                    <>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        Joined
                      </th>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        Activity
                      </th>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        Risk Level
                      </th>
                      <th className="px-6 py-3 text-left text-subtext font-medium text-gray-500 dark:text-gray-400">
                        Actions
                      </th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-light-border dark:divide-dark-border">
                {activeFilter === "high-risk" &&
                  mockHighRiskPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-light-bg dark:hover:bg-dark-bg transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-body font-medium text-light-text dark:text-dark-text">
                          {post.title}
                        </div>
                        <div className="text-subtext text-gray-500 dark:text-gray-400 mt-1">
                          {post.timeAgo}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-body text-light-text dark:text-dark-text">
                          {post.author}
                        </div>
                        <div className="text-subtext text-gray-500 dark:text-gray-400">
                          {post.email}
                        </div>
                        <div className="text-subtext text-gray-400 dark:text-gray-500 mt-1">
                          Age: {post.accountAge} • Velocity: {post.postingVelocity}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-body text-light-text dark:text-dark-text capitalize">
                          {post.riskLevel}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          {post.patterns.map((pattern, idx) => (
                            <span
                              key={idx}
                              className="text-subtext text-gray-600 dark:text-gray-400"
                            >
                              {pattern}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors">
                            <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors">
                            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors">
                            <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                {activeFilter === "new-users" &&
                  mockNewUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-light-bg dark:hover:bg-dark-bg transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-body font-medium text-light-text dark:text-dark-text">
                          {user.name}
                        </div>
                        <div className="text-subtext text-gray-500 dark:text-gray-400">
                          {user.email}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-body text-light-text dark:text-dark-text">
                          {user.joinedAt}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-body text-light-text dark:text-dark-text">
                          {user.posts} posts
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-body text-light-text dark:text-dark-text capitalize">
                          {user.riskLevel}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors">
                            <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors">
                            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-light-border dark:hover:bg-dark-border transition-colors">
                            <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}


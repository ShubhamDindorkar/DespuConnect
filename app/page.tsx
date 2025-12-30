"use client";

import { useState } from "react";
import NavbarCard from "@/components/navbar-card";
import { PostCard } from "@/components/post-card";
import { SortSelector } from "@/components/sort-selector";
import { SubjectSelector } from "@/components/subject-selector";
import { BookOpen, Users, MessageSquare } from "lucide-react";
import DarkVeil from "@/components/dark-veil";

// Mock data - in production, this would come from your database
const mockPosts = [
  {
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
    commentCount: 12,
    excerpt:
      "Can someone explain the difference between in-order, pre-order, and post-order traversal? I'm preparing for the exam next week and these concepts are confusing me.",
  },
  {
    id: "2",
    title: "Quantum Mechanics: Wave-Particle Duality Explained",
    author: {
      name: "Alex Rivera",
      email: "alex@university.edu",
      avatar: undefined,
    },
    timeAgo: "5 hours ago",
    subject: "Physics",
    tags: ["PHY 201", "Quantum Mechanics", "Study Help"],
    trustLevel: "low" as const,
    commentCount: 8,
    excerpt:
      "I'm struggling with the concept of wave-particle duality. Can anyone recommend good resources or explain how electrons can behave as both waves and particles?",
  },
  {
    id: "3",
    title: "Calculus II: Integration by Parts Practice Problems",
    author: {
      name: "Jordan Kim",
      email: "jordan@university.edu",
      avatar: undefined,
    },
    timeAgo: "1 day ago",
    subject: "Mathematics",
    tags: ["MATH 202", "Calculus", "Practice Problems"],
    trustLevel: "low" as const,
    commentCount: 15,
    excerpt:
      "Working through integration by parts problems. Here are some practice problems I found helpful. Feel free to share your solutions or ask questions!",
  },
  {
    id: "4",
    title: "Organic Chemistry: Reaction Mechanisms Study Guide",
    author: {
      name: "Maria Garcia",
      email: "maria@university.edu",
      avatar: undefined,
    },
    timeAgo: "2 days ago",
    subject: "Chemistry",
    tags: ["CHEM 301", "Organic Chemistry", "Study Guide"],
    trustLevel: "low" as const,
    commentCount: 24,
    excerpt:
      "Created a comprehensive study guide for reaction mechanisms. Includes SN1, SN2, E1, and E2 reactions with examples. Happy to share if anyone needs it!",
  },
  {
    id: "5",
    title: "Study Group for Biology 101 - Cell Structure Exam",
    author: {
      name: "David Park",
      email: "david@university.edu",
      avatar: undefined,
    },
    timeAgo: "3 days ago",
    subject: "Biology",
    tags: ["BIO 101", "Cell Biology", "Study Group", "Exam Prep"],
    trustLevel: "low" as const,
    commentCount: 9,
    excerpt:
      "Forming a study group for the Cell Structure exam. We'll meet in the library study room 204, Tuesday and Thursday evenings. All welcome!",
  },
];

type Subject = "all" | "computer-science" | "mathematics" | "physics" | "chemistry" | "biology" | "engineering" | "business" | "humanities";

export default function HomePage() {
  const [sortBy, setSortBy] = useState<"latest" | "trusted" | "discussed" | "recommended">("latest");
  const [selectedSubject, setSelectedSubject] = useState<Subject>("all");

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg relative overflow-hidden">
      {/* Background DarkVeil */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none" 
        style={{ 
          width: "100vw", 
          height: "100vh",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        }}
      >
        <DarkVeil
          speed={1}
          hueShift={0}
          noiseIntensity={0}
          scanlineIntensity={0}
          warpAmount={0}
        />
      </div>

      <div className="relative w-full pt-2 z-20">
        <NavbarCard />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-8 relative z-20">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-h1-lg font-medium text-light-text dark:text-dark-text mb-2">
                Academic Discussions
              </h1>
              <p className="text-body text-gray-600 dark:text-gray-400">
                Explore topics, ask questions, and collaborate with students and faculty
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4 flex-wrap">
            <SubjectSelector value={selectedSubject} onChange={setSelectedSubject} />
            <SortSelector value={sortBy} onChange={setSortBy} />
          </div>
        </div>

        {/* Subject Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-light-accent dark:text-dark-accent" />
              <div>
                <div className="text-h3 font-medium text-light-text dark:text-dark-text">
                  12 Subjects
                </div>
                <div className="text-subtext text-gray-500 dark:text-gray-400">
                  Active courses
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-light-accent dark:text-dark-accent" />
              <div>
                <div className="text-h3 font-medium text-light-text dark:text-dark-text">
                  248 Topics
                </div>
                <div className="text-subtext text-gray-500 dark:text-gray-400">
                  Active discussions
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-light-accent dark:text-dark-accent" />
              <div>
                <div className="text-h3 font-medium text-light-text dark:text-dark-text">
                  1,234 Students
                </div>
                <div className="text-subtext text-gray-500 dark:text-gray-400">
                  Active members
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feed */}
        <div className="space-y-4">
          {mockPosts.map((post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </div>

        {/* Empty State (hidden when posts exist) */}
        {mockPosts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-body text-gray-500 dark:text-gray-400 mb-2">
              No topics found
            </p>
            <p className="text-subtext text-gray-400 dark:text-gray-500">
              Be the first to start a discussion in this subject
            </p>
          </div>
        )}
      </main>
    </div>
  );
}


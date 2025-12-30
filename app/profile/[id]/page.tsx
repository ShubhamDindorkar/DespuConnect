import NavbarCard from "@/components/navbar-card";
import { Mail, Shield, Clock } from "lucide-react";
import { PostCard } from "@/components/post-card";

// Mock data
const mockProfile = {
  id: "1",
  name: "Sarah Chen",
  email: "sarah@university.edu",
  avatar: undefined,
  verified: true,
  joinedAt: "January 2023",
  trustHistory: [
    { date: "2024-03-15", level: "low" as const, reason: "Normal activity" },
    { date: "2024-02-10", level: "low" as const, reason: "Normal activity" },
    { date: "2024-01-05", level: "medium" as const, reason: "Unusual posting pattern" },
  ],
  stats: {
    posts: 24,
    comments: 156,
    reputation: "Active Student",
  },
  recentPosts: [
    {
      id: "1",
      title: "Understanding Binary Trees and Traversal Algorithms - CS 301",
      author: {
        name: "Sarah Chen",
        email: "sarah@university.edu",
      },
      timeAgo: "2 hours ago",
      subject: "Computer Science",
      tags: ["CS 301", "Data Structures", "Algorithms"],
      trustLevel: "low" as const,
      commentCount: 12,
    },
    {
      id: "2",
      title: "Calculus II: Integration by Parts Practice Problems",
      author: {
        name: "Sarah Chen",
        email: "sarah@university.edu",
      },
      timeAgo: "1 week ago",
      subject: "Mathematics",
      tags: ["MATH 202", "Calculus", "Practice Problems"],
      trustLevel: "low" as const,
      commentCount: 8,
    },
  ],
};

export default function ProfilePage({ params }: { params: { id: string } }) {
  const profile = mockProfile; // In production, fetch by params.id

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg relative">
      <div className="relative w-full pt-2">
        <NavbarCard />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-8">
        {/* Profile Header */}
        <div className="p-8 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card mb-8">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-light-accent dark:bg-dark-accent flex items-center justify-center flex-shrink-0">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="text-white text-2xl font-medium">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-h1 font-medium text-light-text dark:text-dark-text">
                  {profile.name}
                </h1>
                {profile.verified && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800">
                    <Mail className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                    <span className="text-subtext font-medium text-emerald-700 dark:text-emerald-400">
                      Verified
                    </span>
                  </div>
                )}
              </div>
              <p className="text-body text-gray-600 dark:text-gray-400 mb-4">
                {profile.email}
              </p>
              <div className="flex items-center gap-2 text-subtext text-gray-500 dark:text-gray-400 mb-6">
                <Clock className="w-4 h-4" />
                <span>Joined {profile.joinedAt}</span>
              </div>
              <div className="flex items-center gap-6">
                <div>
                  <div className="text-h3 font-medium text-light-text dark:text-dark-text">
                    {profile.stats.posts}
                  </div>
                  <div className="text-subtext text-gray-500 dark:text-gray-400">
                    Posts
                  </div>
                </div>
                <div>
                  <div className="text-h3 font-medium text-light-text dark:text-dark-text">
                    {profile.stats.comments}
                  </div>
                  <div className="text-subtext text-gray-500 dark:text-gray-400">
                    Comments
                  </div>
                </div>
                <div>
                  <div className="text-body font-medium text-light-text dark:text-dark-text">
                    {profile.stats.reputation}
                  </div>
                  <div className="text-subtext text-gray-500 dark:text-gray-400">
                    Reputation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-h2 font-medium text-light-text dark:text-dark-text">
              Recent Topics
            </h2>
            <div className="space-y-4">
              {profile.recentPosts.map((post) => (
                <PostCard key={post.id} {...post} />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* AI Trust History */}
            <div className="p-6 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-light-accent dark:text-dark-accent" />
                <h3 className="text-h3 font-medium text-light-text dark:text-dark-text">
                  Trust History
                </h3>
              </div>
              <div className="space-y-4">
                {profile.trustHistory.map((entry, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-subtext text-gray-500 dark:text-gray-400">
                          {new Date(entry.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-body text-gray-600 dark:text-gray-400">
                        {entry.reason}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


"use client";

import NavbarCard from "@/components/navbar-card";
import { Shield, Mail } from "lucide-react";

export default function AuthPage() {
  const handleGoogleSignIn = () => {
    // In production, this would trigger NextAuth Google provider
    console.log("Sign in with Google");
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg relative">
      <div className="relative w-full pt-2">
        <NavbarCard />
      </div>

      <main className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-8">
        <div className="p-8 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-light-accent dark:bg-dark-accent flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-h1 font-medium text-light-text dark:text-dark-text mb-2">
              Welcome to DespuConnect
            </h1>
            <p className="text-body text-gray-600 dark:text-gray-400">
              Sign in with your university email to join academic discussions
            </p>
          </div>

          {/* Google Sign In */}
          <button
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-body font-medium text-light-text dark:text-dark-text hover:bg-light-border dark:hover:bg-dark-border transition-colors mb-6"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          {/* Email Verification Notice */}
          <div className="flex items-start gap-3 p-4 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border">
            <Mail className="w-5 h-5 text-light-accent dark:text-dark-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-body font-medium text-light-text dark:text-dark-text mb-1">
                Verified Email Required
              </p>
              <p className="text-subtext text-gray-600 dark:text-gray-400">
                Only verified university email addresses can access DespuConnect. This ensures a safe and secure environment for students and faculty.
              </p>
            </div>
          </div>

          {/* Privacy Notice */}
          <p className="text-center text-subtext text-gray-500 dark:text-gray-400 mt-6">
            By continuing, you agree to our privacy policy and terms of service.
          </p>
        </div>
      </main>
    </div>
  );
}


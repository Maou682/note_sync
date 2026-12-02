"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  ArrowRight,
  ArrowLeft,
  Folder,
  Calendar,
  Zap,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function SignInPage() {
  const router = useRouter();
  const { signIn, isAuthenticated } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
  }>({});

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  const validate = () => {
    const newErrors: {
      email?: string;
      password?: string;
    } = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!validate()) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 400));

    const result = signIn(email, password);
    setIsLoading(false);

    if (result.success) {
      router.push("/dashboard");
    } else {
      setErrors({
        general: result.error,
      });
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0D0C18] px-4 py-8 text-slate-100 sm:px-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-[#12111F] lg:grid-cols-12">
        {/* Left Brand & Workspace Preview Panel */}
        <div className="hidden flex-col justify-between border-r border-slate-800/90 bg-[#12111F] p-9 lg:col-span-5 lg:flex">
          <div>
            {/* NoteSync Logo (Enlarges on Hover) */}
            <Link
              href="/"
              className="group inline-flex cursor-pointer items-center gap-3 transition-transform duration-200 hover:scale-110 active:scale-95"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white transition-colors duration-200 group-hover:bg-purple-500">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-lg font-bold tracking-tight text-white">
                  Note<span className="text-purple-400">Sync</span>
                </span>
                <span className="block text-[11px] text-slate-400">
                  Capture • Organize • Sync
                </span>
              </div>
            </Link>

            <h2 className="mt-10 text-2xl font-bold leading-snug tracking-tight text-white">
              Your ideas,{" "}
              <span className="text-purple-400">organized in one place.</span>
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              Jump right back into your student workspace, filter notes by tag,
              and track daily progress without distractions.
            </p>

            {/* Purple Feature Cards */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#161524] p-3.5 transition-all duration-200 hover:scale-[1.03] hover:border-purple-500/80 hover:bg-[#1B1A2D]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-950 text-purple-400">
                  <Folder className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Smart Tag Filters
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Sort Work, School, Personal &amp; Ideas in one click
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#161524] p-3.5 transition-all duration-200 hover:scale-[1.03] hover:border-purple-500/80 hover:bg-[#1B1A2D]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-950 text-purple-400">
                  <Calendar className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Built-In Schedule &amp; Stats
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Track word counts and notes updated today
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#161524] p-3.5 transition-all duration-200 hover:scale-[1.03] hover:border-purple-500/80 hover:bg-[#1B1A2D]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-950 text-purple-400">
                  <Zap className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Instant Quick Access
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Create and edit notes right from your dashboard
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            NoteSync • Student Workspace
          </p>
        </div>

        {/* Right Sign In Form Panel */}
        <div className="flex flex-col justify-center bg-[#161524] p-7 sm:p-11 lg:col-span-7">
          <div className="mx-auto w-full max-w-md">
            {/* Mobile Logo */}
            <div className="mb-6 text-center lg:hidden">
              <Link
                href="/"
                className="group inline-flex cursor-pointer items-center gap-3 transition-transform duration-200 hover:scale-110 active:scale-95"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white transition-colors duration-200 group-hover:bg-purple-500">
                  <FileText className="h-5 w-5" />
                </span>
                <span className="text-xl font-bold tracking-tight text-white">
                  Note<span className="text-purple-400">Sync</span>
                </span>
              </Link>
            </div>

            {/* Heading */}
            <div className="mb-7 text-center lg:text-left">
              <h1 className="text-3xl font-bold tracking-tight text-white">
                Welcome <span className="text-purple-400">back!</span>
              </h1>
              <p className="mt-2 text-xs text-slate-400">
                Sign in to access your notes and stay in sync.
              </p>
            </div>

            {errors.general && (
              <div className="mb-5 rounded-xl border border-red-900/80 bg-red-950/60 px-4 py-3">
                <p className="text-xs font-medium text-red-300">
                  {errors.general}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input (Scales & Highlights Purple on Hover) */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Email address
                </label>
                <div className="group relative transition-transform duration-200 hover:scale-[1.02]">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-hover:text-purple-400 group-focus-within:text-purple-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nigga@example.com"
                    autoComplete="email"
                    className="w-full cursor-text rounded-xl border border-slate-800 bg-[#0D0C18] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-purple-500 hover:bg-[#111022] focus:border-purple-500 focus:outline-none [color-scheme:dark]"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Password Input (Scales & Highlights Purple on Hover) */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Password
                </label>
                <div className="group relative transition-transform duration-200 hover:scale-[1.02]">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-hover:text-purple-400 group-focus-within:text-purple-400" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full cursor-text rounded-xl border border-slate-800 bg-[#0D0C18] py-3 pl-10 pr-11 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-purple-500 hover:bg-[#111022] focus:border-purple-500 focus:outline-none [color-scheme:dark]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-slate-400 transition-all duration-200 hover:scale-125 hover:bg-purple-950 hover:text-purple-300 active:scale-95"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Primary Purple Sign In Button (Scales Up on Hover) */}
              <button
                type="submit"
                disabled={isLoading}
                className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.04] hover:bg-purple-500 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <LogIn className="h-4 w-4" />
                <span>{isLoading ? "Signing in..." : "Sign in"}</span>
              </button>
            </form>

            {/* Create Account Link (Scales Up on Hover) */}
            <p className="mt-6 border-t border-slate-800/80 pt-5 text-center text-xs text-slate-400">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 font-semibold text-purple-400 transition-all duration-200 hover:scale-110 hover:bg-purple-950/60 hover:text-purple-300 active:scale-95"
              >
                <span>Create an account</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </p>

            {/* Back to Home Link (Scales Up on Hover) */}
            <div className="mt-3 text-center">
              <Link
                href="/"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-400 transition-all duration-200 hover:scale-110 hover:bg-purple-950/50 hover:text-purple-300 active:scale-95"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
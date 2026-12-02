"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  ArrowRight,
  ArrowLeft,
  Folder,
  Calendar,
  Zap,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function SignUpPage() {
  const router = useRouter();
  const { signUp, isAuthenticated } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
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
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
    } = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (name.trim().length > 50) {
      newErrors.name = "Name must be less than 50 characters";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    } else if (password.length > 100) {
      newErrors.password = "Password must be less than 100 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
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

    // Preserves your exact AuthContext signature: signUp(email, password, name)
    const result = signUp(email.trim(), password, name.trim());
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
              Start capturing{" "}
              <span className="text-purple-400">your best ideas today.</span>
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              Create your free student workspace to organize lectures, project
              plans, and daily tasks in one clean hub.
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

        {/* Right Sign Up Form Panel */}
        <div className="flex flex-col justify-center bg-[#161524] p-7 sm:p-10 lg:col-span-7">
          <div className="mx-auto w-full max-w-md">
            {/* Mobile Logo */}
            <div className="mb-5 text-center lg:hidden">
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
            <div className="mb-6 text-center lg:text-left">
              <h1 className="text-3xl font-bold tracking-tight text-white">
                Create your <span className="text-purple-400">account</span>
              </h1>
              <p className="mt-1.5 text-xs text-slate-400">
                Start organizing your ideas and boost productivity.
              </p>
            </div>

            {errors.general && (
              <div className="mb-4 rounded-xl border border-red-900/80 bg-red-950/60 px-4 py-3">
                <p className="text-xs font-medium text-red-300">
                  {errors.general}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Full name
                </label>
                <div className="group relative transition-transform duration-200 hover:scale-[1.02]">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-hover:text-purple-400 group-focus-within:text-purple-400" />
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ethom Vaugh Ghan"
                    autoComplete="name"
                    className="w-full cursor-text rounded-xl border border-slate-800 bg-[#0D0C18] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-purple-500 hover:bg-[#111022] focus:border-purple-500 focus:outline-none [color-scheme:dark]"
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-xs font-medium text-slate-300"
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
                    className="w-full cursor-text rounded-xl border border-slate-800 bg-[#0D0C18] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-purple-500 hover:bg-[#111022] focus:border-purple-500 focus:outline-none [color-scheme:dark]"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1 block text-xs font-medium text-slate-300"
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
                    placeholder="Create a password (min. 6 characters)"
                    autoComplete="new-password"
                    className="w-full cursor-text rounded-xl border border-slate-800 bg-[#0D0C18] py-2.5 pl-10 pr-11 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-purple-500 hover:bg-[#111022] focus:border-purple-500 focus:outline-none [color-scheme:dark]"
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
                  <p className="mt-1 text-xs text-red-400">{errors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Confirm password
                </label>
                <div className="group relative transition-transform duration-200 hover:scale-[1.02]">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-hover:text-purple-400 group-focus-within:text-purple-400" />
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    className="w-full cursor-text rounded-xl border border-slate-800 bg-[#0D0C18] py-2.5 pl-10 pr-11 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-purple-500 hover:bg-[#111022] focus:border-purple-500 focus:outline-none [color-scheme:dark]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-slate-400 transition-all duration-200 hover:scale-125 hover:bg-purple-950 hover:text-purple-300 active:scale-95"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Primary Purple Create Account Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.04] hover:bg-purple-500 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <UserPlus className="h-4 w-4" />
                <span>
                  {isLoading ? "Creating account..." : "Create account"}
                </span>
              </button>
            </form>

            {/* Sign In Link */}
            <p className="mt-5 border-t border-slate-800/80 pt-4 text-center text-xs text-slate-400">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 font-semibold text-purple-400 transition-all duration-200 hover:scale-110 hover:bg-purple-950/60 hover:text-purple-300 active:scale-95"
              >
                <span>Sign in</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </p>

            {/* Back to Home Link */}
            <div className="mt-2 text-center">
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
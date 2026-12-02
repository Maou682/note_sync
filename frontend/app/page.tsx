"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  ArrowRight,
  LogIn,
  UserPlus,
  Folder,
  Calendar,
  Zap,
  ShieldCheck,
  Search,
  Sparkles,
  Briefcase,
  GraduationCap,
  User,
  Lightbulb,
  Clock,
  CheckCircle2,
  Plus,
} from "lucide-react";

type DemoTag = "Work" | "School" | "Personal" | "Ideas";

const DEMO_WORKSPACE: Record<
  DemoTag,
  {
    badgeStyle: string;
    cardBorder: string;
    stats: { notes: number; words: number; streak: string };
    notes: {
      title: string;
      preview: string;
      updated: string;
      tag: DemoTag;
    }[];
  }
> = {
  Work: {
    badgeStyle: "border-purple-700 bg-purple-950 text-purple-300",
    cardBorder: "hover:border-purple-500",
    stats: { notes: 12, words: 1840, streak: "4 updated today" },
    notes: [
      {
        title: "Q4 Sprint Roadmap & Deliverables",
        preview:
          "Finalize API endpoints by Thursday, review UI micro-interactions, and push production build.",
        updated: "12 mins ago",
        tag: "Work",
      },
      {
        title: "Client Presentation Talking Points",
        preview:
          "Highlight instant search filtering, zero-clutter dark mode, and tag organization.",
        updated: "2 hours ago",
        tag: "Work",
      },
    ],
  },
  School: {
    badgeStyle: "border-indigo-700 bg-indigo-950 text-indigo-300",
    cardBorder: "hover:border-indigo-500",
    stats: { notes: 9, words: 2410, streak: "2 updated today" },
    notes: [
      {
        title: "Data Structures — Binary Trees & Big-O",
        preview:
          "Balanced BST guarantees O(log n) search, insert, and delete operations across nodes.",
        updated: "25 mins ago",
        tag: "School",
      },
      {
        title: "Software Engineering Rubric Checklist",
        preview:
          "Verify responsive breakpoints, clean Tailwind utilities, and complete CRUD persistence.",
        updated: "Yesterday",
        tag: "School",
      },
    ],
  },
  Personal: {
    badgeStyle: "border-emerald-700 bg-emerald-950 text-emerald-300",
    cardBorder: "hover:border-emerald-500",
    stats: { notes: 6, words: 920, streak: "1 updated today" },
    notes: [
      {
        title: "Weekend Reset & Reading List",
        preview:
          "Finish Atomic Habits chapter 4, organize desk setup, and prep meals for Monday.",
        updated: "1 hour ago",
        tag: "Personal",
      },
      {
        title: "Fitness & Hydration Goals",
        preview:
          "30-minute evening walk + 2.5L water target daily to stay sharp during study sessions.",
        updated: "3 days ago",
        tag: "Personal",
      },
    ],
  },
  Ideas: {
    badgeStyle: "border-amber-700 bg-amber-950 text-amber-300",
    cardBorder: "hover:border-amber-500",
    stats: { notes: 8, words: 1350, streak: "3 updated today" },
    notes: [
      {
        title: "Keyboard Shortcuts for Power Users",
        preview:
          "Press Cmd/Ctrl + K to jump straight to search or N to open a blank note modal.",
        updated: "5 mins ago",
        tag: "Ideas",
      },
      {
        title: "Markdown Export & Study Flashcards",
        preview:
          "Convert bulleted class notes into quick self-quiz cards before exam week.",
        updated: "4 hours ago",
        tag: "Ideas",
      },
    ],
  },
};

const TAG_BUTTONS: {
  label: DemoTag;
  icon: React.ReactNode;
  activeClass: string;
}[] = [
  {
    label: "Work",
    icon: <Briefcase className="h-3.5 w-3.5" />,
    activeClass: "border-purple-400 bg-purple-600 text-white",
  },
  {
    label: "School",
    icon: <GraduationCap className="h-3.5 w-3.5" />,
    activeClass: "border-indigo-400 bg-indigo-600 text-white",
  },
  {
    label: "Personal",
    icon: <User className="h-3.5 w-3.5" />,
    activeClass: "border-emerald-400 bg-emerald-600 text-white",
  },
  {
    label: "Ideas",
    icon: <Lightbulb className="h-3.5 w-3.5" />,
    activeClass: "border-amber-400 bg-amber-600 text-white",
  },
];

export default function Home() {
  const [activeTag, setActiveTag] = useState<DemoTag>("Work");
  const currentDemo = DEMO_WORKSPACE[activeTag];

  return (
    <main className="min-h-screen bg-[#0D0C18] text-slate-100">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#12111F]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          {/* Exact NoteSync Logo */}
          <Link
            href="/"
            className="group inline-flex cursor-pointer items-center gap-3 transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white transition-colors duration-200 group-hover:bg-purple-500">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <span className="block text-xl font-bold tracking-tight text-white">
                Note<span className="text-purple-400">Sync</span>
              </span>
              <span className="hidden text-[10px] text-slate-400 sm:block">
                Capture • Organize • Sync
              </span>
            </div>
          </Link>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/signin"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-800 bg-[#161524] px-4 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:scale-105 hover:border-purple-500 hover:bg-[#1E1C30] hover:text-white active:scale-95"
            >
              <LogIn className="h-4 w-4 text-purple-400" />
              <span>Sign in</span>
            </Link>

            <Link
              href="/signup"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-purple-500 active:scale-95"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section + Live Interactive Workspace Preview */}
      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          {/* Centered Headline & CTAs */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-800/80 bg-purple-950/60 px-4 py-1.5 text-xs font-semibold text-purple-300">
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              <span>Focused Dark Workspace for Students &amp; Creators</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Capture your thoughts,
              <span className="mt-1 block text-purple-400">
                organized in one place.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Write lecture notes, plan projects, and sort every idea with
              color-coded tags—built for speed without visual clutter.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-purple-500 active:scale-95 sm:w-auto"
              >
                <UserPlus className="h-4 w-4" />
                <span>Create free workspace</span>
              </Link>

              <Link
                href="/signin"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#161524] px-7 py-3.5 text-sm font-semibold text-slate-200 transition-all duration-200 hover:scale-105 hover:border-purple-500 hover:bg-[#1B1A2D] hover:text-white active:scale-95 sm:w-auto"
              >
                <LogIn className="h-4 w-4 text-purple-400" />
                <span>Sign in</span>
              </Link>
            </div>
          </div>

          {/* Interactive Live Workspace Showcase Window */}
          <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-[#12111F]">
            {/* Window Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#161524] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-medium text-slate-400">
                  Interactive Preview — Click a tag to filter notes
                </span>
              </div>

              {/* Interactive Tag Switcher Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {TAG_BUTTONS.map((btn) => {
                  const isSelected = activeTag === btn.label;
                  return (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() => setActiveTag(btn.label)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200 hover:scale-105 active:scale-95 ${
                        isSelected
                          ? btn.activeClass
                          : "border-slate-800 bg-[#0D0C18] text-slate-400 hover:border-purple-500/60 hover:text-white"
                      }`}
                    >
                      {btn.icon}
                      <span>{btn.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preview Body */}
            <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-12">
              {/* Left Mini Stats Column */}
              <div className="space-y-3 lg:col-span-4">
                <div className="rounded-2xl border border-slate-800 bg-[#161524] p-4 transition-all duration-200 hover:scale-[1.02] hover:border-purple-500/70">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Active Workspace Filter
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xl font-bold text-white">
                      {activeTag} Notes
                    </span>
                    <span
                      className={`rounded-lg border px-2.5 py-0.5 text-xs font-semibold ${currentDemo.badgeStyle}`}
                    >
                      {currentDemo.stats.notes} total
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-800 bg-[#161524] p-3.5 transition-all duration-200 hover:scale-[1.03] hover:border-purple-500/60">
                    <p className="text-lg font-bold text-white">
                      {currentDemo.stats.words}
                    </p>
                    <p className="text-[11px] text-slate-400">Words Written</p>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-[#161524] p-3.5 transition-all duration-200 hover:scale-[1.03] hover:border-purple-500/60">
                    <p className="text-sm font-bold text-purple-400">Synced</p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {currentDemo.stats.streak}
                    </p>
                  </div>
                </div>

                <Link
                  href="/signup"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-purple-500/70 bg-purple-950/30 p-3.5 text-xs font-semibold text-purple-300 transition-all duration-200 hover:scale-[1.02] hover:border-purple-400 hover:bg-purple-950/60 hover:text-white active:scale-95"
                >
                  <Plus className="h-4 w-4" />
                  <span>Try creating your own note</span>
                </Link>
              </div>

              {/* Right Live Filtered Note Cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {currentDemo.notes.map((item) => (
                  <Link
                    key={item.title}
                    href="/signup"
                    className={`group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#161524] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#1B1A2D] ${currentDemo.cardBorder}`}
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <span
                          className={`rounded-lg border px-2.5 py-0.5 text-[11px] font-semibold ${currentDemo.badgeStyle}`}
                        >
                          {item.tag}
                        </span>
                        <span className="text-[11px] font-medium text-purple-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          Open →
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-white transition-colors group-hover:text-purple-300">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {item.preview}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-1.5 border-t border-slate-800/80 pt-3 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" />
                      <span>Updated {item.updated}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — 3-Step Workflow */}
      <section className="border-t border-slate-800/90 bg-[#12111F] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Built for a{" "}
              <span className="text-purple-400">smooth daily workflow</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-400">
              Three simple steps from quick thought to organized knowledge.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {/* Step 1 */}
            <Link
              href="/signup"
              className="group block cursor-pointer rounded-2xl border border-slate-800 bg-[#161524] p-7 transition-all duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:border-purple-500 hover:bg-[#1B1A2D] active:scale-[0.99]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-950 text-purple-400 transition-transform duration-200 group-hover:scale-110">
                  <Zap className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-slate-800 bg-[#0D0C18] px-3 py-1 text-xs font-bold text-purple-400">
                  01
                </span>
              </div>

              <h3 className="text-lg font-bold text-white transition-colors group-hover:text-purple-300">
                Capture Instantly
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Open a clean editor from anywhere on your dashboard and jot down
                ideas before they slip away.
              </p>
            </Link>

            {/* Step 2 */}
            <Link
              href="/signup"
              className="group block cursor-pointer rounded-2xl border border-slate-800 bg-[#161524] p-7 transition-all duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:border-purple-500 hover:bg-[#1B1A2D] active:scale-[0.99]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-950 text-purple-400 transition-transform duration-200 group-hover:scale-110">
                  <Folder className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-slate-800 bg-[#0D0C18] px-3 py-1 text-xs font-bold text-purple-400">
                  02
                </span>
              </div>

              <h3 className="text-lg font-bold text-white transition-colors group-hover:text-purple-300">
                Tag &amp; Categorize
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Assign Work, School, Personal, or Ideas badges and filter your
                entire workspace in a single click.
              </p>
            </Link>

            {/* Step 3 */}
            <Link
              href="/signin"
              className="group block cursor-pointer rounded-2xl border border-slate-800 bg-[#161524] p-7 transition-all duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:border-purple-500 hover:bg-[#1B1A2D] active:scale-[0.99]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-950 text-purple-400 transition-transform duration-200 group-hover:scale-110">
                  <ShieldCheck className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-slate-800 bg-[#0D0C18] px-3 py-1 text-xs font-bold text-purple-400">
                  03
                </span>
              </div>

              <h3 className="text-lg font-bold text-white transition-colors group-hover:text-purple-300">
                Track &amp; Stay Synced
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Monitor your word count, review notes updated today, and keep
                your schedule visible right beside your work.
              </p>
            </Link>
          </div>

          {/* Bottom Feature Strip */}
          <div className="mt-10 grid gap-4 rounded-2xl border border-slate-800 bg-[#161524] p-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-950 text-purple-400">
                <Search className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">
                  Real-Time Search
                </p>
                <p className="text-[11px] text-slate-400">
                  Find any title or keyword immediately
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-950 text-purple-400">
                <Calendar className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">
                  Built-In Calendar
                </p>
                <p className="text-[11px] text-slate-400">
                  Keep deadlines in view while you write
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-950 text-purple-400">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">
                  Zero Clutter Interface
                </p>
                <p className="text-[11px] text-slate-400">
                  Designed for focus across desktop and mobile
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Conversion Banner */}
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl border border-purple-800/70 bg-[#161524] p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-xl font-bold text-white">
                Ready to organize your notes?
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Create your account in seconds and start writing right away.
              </p>
            </div>

            <Link
              href="/signup"
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-purple-500 active:scale-95"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/90 bg-[#0D0C18] px-4 py-7 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-purple-600 text-white">
              <FileText className="h-3.5 w-3.5" />
            </span>
            <p>© 2026 NoteSync. All rights reserved.</p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/signin"
              className="cursor-pointer rounded-lg px-2 py-1 transition-all duration-150 hover:scale-105 hover:text-purple-400"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="cursor-pointer rounded-lg px-2 py-1 transition-all duration-150 hover:scale-105 hover:text-purple-400"
            >
              Create account
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
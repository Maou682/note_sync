"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  LogOut,
  FileText,
  Search,
  Home,
  Folder,
  BookOpen,
  Clock,
  LayoutGrid,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Zap,
  ArrowRight,
  Menu,
  X,
  Briefcase,
  GraduationCap,
  User,
  Lightbulb,
  Layers,
} from "lucide-react";

import { useAuth } from "@/contexts/AuthContext";
import { useNotes } from "@/contexts/NotesContext";
import { NoteCard } from "@/components/NoteCard";
import { NoteModal } from "@/components/NoteModal";
import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { Note, NoteCategory } from "@/types";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

function detectCategory(note: Note): NoteCategory {
  if (note.category) return note.category;

  const text = `${note.title} ${note.content}`.toLowerCase();
  if (
    text.includes("school") ||
    text.includes("study") ||
    text.includes("exam") ||
    text.includes("class") ||
    text.includes("lecture")
  ) {
    return "School";
  }
  if (
    text.includes("personal") ||
    text.includes("home") ||
    text.includes("family") ||
    text.includes("life")
  ) {
    return "Personal";
  }
  if (
    text.includes("idea") ||
    text.includes("brainstorm") ||
    text.includes("concept")
  ) {
    return "Ideas";
  }
  return "Work";
}

const TAG_ICON_LIST: {
  name: NoteCategory;
  icon: React.ReactNode;
  idleStyle: string;
  activeStyle: string;
}[] = [
  {
    name: "Work",
    icon: <Briefcase className="h-5 w-5" />,
    idleStyle:
      "border-violet-800/70 bg-violet-950/60 text-violet-400 hover:border-violet-400 hover:bg-violet-950 hover:text-violet-200",
    activeStyle: "border-violet-400 bg-violet-600 text-white",
  },
  {
    name: "School",
    icon: <GraduationCap className="h-5 w-5" />,
    idleStyle:
      "border-indigo-800/70 bg-indigo-950/60 text-indigo-400 hover:border-indigo-400 hover:bg-indigo-950 hover:text-indigo-200",
    activeStyle: "border-indigo-400 bg-indigo-600 text-white",
  },
  {
    name: "Personal",
    icon: <User className="h-5 w-5" />,
    idleStyle:
      "border-emerald-800/70 bg-emerald-950/60 text-emerald-400 hover:border-emerald-400 hover:bg-emerald-950 hover:text-emerald-200",
    activeStyle: "border-emerald-400 bg-emerald-600 text-white",
  },
  {
    name: "Ideas",
    icon: <Lightbulb className="h-5 w-5" />,
    idleStyle:
      "border-amber-800/70 bg-amber-950/60 text-amber-400 hover:border-amber-400 hover:bg-amber-950 hover:text-amber-200",
    activeStyle: "border-amber-400 bg-amber-600 text-white",
  },
];

export default function DashboardPage() {
  const router = useRouter();

  const { user, signOut, isAuthenticated } = useAuth();
  const { notes, deleteNote } = useNotes();

  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [deletingNote, setDeletingNote] = useState<Note | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | NoteCategory>(
    "All"
  );
  const [onlyToday, setOnlyToday] = useState(false);
  const [activeNav, setActiveNav] = useState<
    "dashboard" | "notes" | "categories"
  >("dashboard");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const [calendarDate, setCalendarDate] = useState(() => new Date());
  const today = useMemo(() => new Date(), []);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/signin");
    }
  }, [isAuthenticated, router]);

  const categorizedNotes = useMemo(() => {
    return notes.map((note) => ({
      note,
      category: detectCategory(note),
    }));
  }, [notes]);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categorizedNotes
      .filter(({ note, category }) => {
        const matchesCat =
          selectedCategory === "All" || category === selectedCategory;
        const matchesSearch =
          !q ||
          note.title.toLowerCase().includes(q) ||
          note.content.toLowerCase().includes(q);
        const d = new Date(note.updatedAt);
        const matchesToday =
          !onlyToday ||
          (d.getDate() === today.getDate() &&
            d.getMonth() === today.getMonth() &&
            d.getFullYear() === today.getFullYear());

        return matchesCat && matchesSearch && matchesToday;
      })
      .sort(
        (a, b) =>
          new Date(b.note.updatedAt).getTime() -
          new Date(a.note.updatedAt).getTime()
      );
  }, [categorizedNotes, selectedCategory, searchQuery, onlyToday, today]);

  const stats = useMemo(() => {
    const distinctCategories = new Set(
      categorizedNotes.map((item) => item.category)
    ).size;
    const totalWords = notes.reduce((sum, n) => {
      const words = n.content?.trim().split(/\s+/).filter(Boolean).length || 0;
      return sum + words;
    }, 0);
    const updatedToday = notes.filter((n) => {
      const d = new Date(n.updatedAt);
      return (
        d.getDate() === today.getDate() &&
        d.getMonth() === today.getMonth() &&
        d.getFullYear() === today.getFullYear()
      );
    }).length;

    return {
      totalNotes: notes.length,
      categoriesCount: distinctCategories,
      totalWords,
      updatedToday,
    };
  }, [notes, categorizedNotes, today]);

  const calendarGrid = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const cells: { day: number; currentMonth: boolean }[] = [];

    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      cells.push({ day: daysInPrevMonth - i, currentMonth: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, currentMonth: true });
    }
    while (cells.length < 35) {
      cells.push({
        day: cells.length - (firstDayOfMonth + daysInMonth) + 1,
        currentMonth: false,
      });
    }

    return {
      monthLabel: calendarDate.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      }),
      cells: cells.slice(0, 35),
    };
  }, [calendarDate]);

  const handleCycleCategory = () => {
    const order: ("All" | NoteCategory)[] = [
      "All",
      "Work",
      "School",
      "Personal",
      "Ideas",
    ];
    const nextIndex = (order.indexOf(selectedCategory) + 1) % order.length;
    setSelectedCategory(order[nextIndex]);
    setOnlyToday(false);
  };

  const handleSignOut = () => {
    signOut();
    router.push("/");
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setIsNoteModalOpen(true);
  };

  const handleDelete = (note: Note) => {
    setDeletingNote(note);
  };

  const confirmDelete = () => {
    if (deletingNote) {
      deleteNote(deletingNote.id);
      setDeletingNote(null);
    }
  };

  const handleCloseModal = () => {
    setIsNoteModalOpen(false);
    setEditingNote(null);
  };

  if (!isAuthenticated) {
    return null;
  }

  const displayName = user?.name || "Student";
  const userInitial = displayName.charAt(0).toUpperCase();

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between border-r border-slate-800/90 bg-[#12111F] p-4 text-slate-200">
      <div>
        {/* Brand Header */}
        <div className="mb-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="group flex cursor-pointer items-center gap-3 text-left transition-transform duration-200 hover:scale-[1.02] active:scale-95"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white transition-colors duration-200 group-hover:bg-violet-500">
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <span className="block text-base font-bold tracking-tight text-white">
                Note<span className="text-violet-400">Sync</span>
              </span>
              <span className="block text-[10px] text-slate-400">
                Capture • Organize • Sync
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(false)}
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-all duration-150 hover:scale-110 hover:bg-slate-800 hover:text-white active:scale-95 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1">
          <button
            type="button"
            onClick={() => {
              setActiveNav("dashboard");
              setSelectedCategory("All");
              setOnlyToday(false);
              setIsMobileSidebarOpen(false);
            }}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
              activeNav === "dashboard" &&
              selectedCategory === "All" &&
              !onlyToday
                ? "bg-violet-600 text-white"
                : "text-slate-400 hover:translate-x-1 hover:bg-[#1B1A2E] hover:text-white"
            }`}
          >
            <Home className="h-4 w-4" />
            <span>Dashboard</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveNav("notes");
              setSelectedCategory("All");
              setOnlyToday(false);
              setIsMobileSidebarOpen(false);
            }}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
              activeNav === "notes"
                ? "bg-violet-600 text-white"
                : "text-slate-400 hover:translate-x-1 hover:bg-[#1B1A2E] hover:text-white"
            }`}
          >
            <span className="flex items-center gap-3">
              <FileText className="h-4 w-4" />
              <span>My Notes</span>
            </span>
            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
              {notes.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveNav("categories");
              handleCycleCategory();
              setIsMobileSidebarOpen(false);
            }}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${
              activeNav === "categories"
                ? "bg-violet-600 text-white"
                : "text-slate-400 hover:translate-x-1 hover:bg-[#1B1A2E] hover:text-white"
            }`}
          >
            <Folder className="h-4 w-4" />
            <span>Categories</span>
          </button>

          {/* Word-Based Category Filter List */}
          <div className="pt-2.5 pl-2">
            <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Filter by Tag
            </p>
            <div className="space-y-0.5">
              {(["All", "Work", "School", "Personal", "Ideas"] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setOnlyToday(false);
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.98] ${
                      selectedCategory === cat && !onlyToday
                        ? "bg-violet-950 text-violet-300"
                        : "text-slate-400 hover:translate-x-1 hover:bg-[#1B1A2E] hover:text-slate-200"
                    }`}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && !onlyToday && (
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                    )}
                  </button>
                )
              )}
            </div>
          </div>
        </nav>
      </div>

      {/* Bottom Stay Productive Card + User Profile */}
      <div className="space-y-3">
        <div className="rounded-2xl border border-slate-800 bg-[#181729] p-3.5 text-center transition-colors duration-200 hover:border-violet-500/50">
          <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-violet-950 text-violet-400">
            <Zap className="h-4 w-4" />
          </div>
          <h3 className="text-xs font-semibold text-white">Stay Productive!</h3>
          <p className="mt-1 text-[11px] leading-snug text-slate-400">
            Organize your thoughts and never forget anything.
          </p>
          <button
            type="button"
            onClick={() => {
              setEditingNote(null);
              setIsNoteModalOpen(true);
              setIsMobileSidebarOpen(false);
            }}
            className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-violet-500 active:scale-95"
          >
            <span>Create Note</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Profile Footer */}
        <div className="flex items-center justify-between border-t border-slate-800/90 pt-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
              {userInitial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">
                {displayName}
              </p>
              <p className="text-[11px] text-slate-400">Student Workspace</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-all duration-150 hover:scale-110 hover:bg-slate-800 hover:text-white active:scale-95"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#0D0C18] text-slate-100 lg:h-screen lg:overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Sidebar Drawer */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-xs">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col lg:overflow-hidden">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-slate-800/80 bg-[#0D0C18] px-4 sm:px-7">
          <div className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="cursor-pointer rounded-lg border border-slate-800 bg-[#161524] p-2 text-slate-300 transition-all duration-150 hover:scale-105 hover:border-violet-500 hover:text-white active:scale-95 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your notes..."
                className="w-full rounded-xl border border-slate-800 bg-[#161524] py-1.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-slate-700 focus:border-violet-500 focus:bg-[#1B1A2D] focus:outline-none"
              />
            </div>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setEditingNote(null);
                setIsNoteModalOpen(true);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-violet-500 active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New Note</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-slate-800 bg-[#161524] text-slate-400 transition-all duration-200 hover:scale-105 hover:border-red-500/60 hover:bg-red-950/40 hover:text-red-300 active:scale-95"
              title="Sign out"
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Viewport-Fit Two-Column Dashboard Body */}
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-4 sm:px-7 lg:overflow-hidden">
          <div className="grid flex-1 gap-5 lg:overflow-hidden xl:grid-cols-12">
            {/* Left 8 Columns: Greeting + Stat Cards + Your Notes */}
            <div
              className={`flex flex-col space-y-3.5 p-1 xl:col-span-8 ${
                filteredNotes.length > 0
                  ? "lg:overflow-y-auto lg:pr-2"
                  : "lg:overflow-hidden"
              }`}
            >
              {/* Greeting Banner */}
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  {getGreeting()},{" "}
                  <span className="text-violet-400">{displayName}!</span>
                </h1>
                <p className="mt-0.5 text-xs text-slate-400">
                  Keep going. Great ideas are just a note away.
                </p>
              </div>

              {/* 4 Interactive Metric Stat Cards */}
              <div className="grid gap-3 sm:grid-cols-2">
                {/* Total Notes -> Shows All Notes */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setOnlyToday(false);
                    setSearchQuery("");
                  }}
                  className="group flex cursor-pointer items-center justify-between rounded-2xl border border-slate-800 bg-[#161524] p-3 text-left transition-all duration-200 hover:scale-[1.015] hover:border-violet-500 hover:bg-[#1B1A2D] active:scale-[0.99]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-950 text-violet-400 transition-transform duration-200 group-hover:scale-110">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-lg font-bold leading-tight text-white">
                        {stats.totalNotes}
                      </p>
                      <p className="text-xs text-slate-400 group-hover:text-slate-300">
                        Total Notes
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-violet-950 px-2.5 py-0.5 text-[11px] font-semibold text-violet-300 transition-colors group-hover:bg-violet-600 group-hover:text-white">
                    Active
                  </span>
                </button>

                {/* Categories -> Cycles Through Tags */}
                <button
                  type="button"
                  onClick={handleCycleCategory}
                  className="group flex cursor-pointer items-center justify-between rounded-2xl border border-slate-800 bg-[#161524] p-3 text-left transition-all duration-200 hover:scale-[1.015] hover:border-indigo-500 hover:bg-[#1B1A2D] active:scale-[0.99]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-950 text-indigo-400 transition-transform duration-200 group-hover:scale-110">
                      <Folder className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-lg font-bold leading-tight text-white">
                        {stats.categoriesCount}
                      </p>
                      <p className="text-xs text-slate-400 group-hover:text-slate-300">
                        Categories
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-indigo-950 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                    Tags
                  </span>
                </button>

                {/* Total Words -> Opens New Note */}
                <button
                  type="button"
                  onClick={() => {
                    setEditingNote(null);
                    setIsNoteModalOpen(true);
                  }}
                  className="group flex cursor-pointer items-center justify-between rounded-2xl border border-slate-800 bg-[#161524] p-3 text-left transition-all duration-200 hover:scale-[1.015] hover:border-amber-500 hover:bg-[#1B1A2D] active:scale-[0.99]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-950 text-amber-400 transition-transform duration-200 group-hover:scale-110">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-lg font-bold leading-tight text-white">
                        {stats.totalWords}
                      </p>
                      <p className="text-xs text-slate-400 group-hover:text-slate-300">
                        Total Words
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-950 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 transition-colors group-hover:bg-amber-600 group-hover:text-white">
                    Written
                  </span>
                </button>

                {/* Updated Today -> Toggles Today's Notes Filter */}
                <button
                  type="button"
                  onClick={() => {
                    setOnlyToday((prev) => !prev);
                    setSelectedCategory("All");
                  }}
                  className={`group flex cursor-pointer items-center justify-between rounded-2xl border p-3 text-left transition-all duration-200 hover:scale-[1.015] active:scale-[0.99] ${
                    onlyToday
                      ? "border-emerald-400 bg-emerald-950/40"
                      : "border-slate-800 bg-[#161524] hover:border-emerald-500 hover:bg-[#1B1A2D]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-950 text-emerald-400 transition-transform duration-200 group-hover:scale-110">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-lg font-bold leading-tight text-white">
                        {stats.updatedToday}
                      </p>
                      <p className="text-xs text-slate-400 group-hover:text-slate-300">
                        Updated Today
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-950 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                    {onlyToday ? "Filtered" : "Synced"}
                  </span>
                </button>
              </div>

              {/* Your Notes Section */}
              <section className="flex flex-1 flex-col">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <LayoutGrid className="h-4 w-4 text-violet-400" />
                    <h2 className="text-base font-bold text-white">Your Notes</h2>
                    {selectedCategory !== "All" && (
                      <span className="rounded-md bg-violet-950 px-2 py-0.5 text-xs font-medium text-violet-300">
                        {selectedCategory}
                      </span>
                    )}
                    {onlyToday && (
                      <span className="rounded-md bg-emerald-950 px-2 py-0.5 text-xs font-medium text-emerald-300">
                        Today
                      </span>
                    )}
                  </div>

                  {selectedCategory !== "All" || searchQuery || onlyToday ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("All");
                        setSearchQuery("");
                        setOnlyToday(false);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-violet-400 transition-all duration-150 hover:scale-105 hover:bg-violet-950/60 hover:text-violet-300 active:scale-95"
                    >
                      <span>View All</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">
                      Showing {filteredNotes.length} of {notes.length}
                    </span>
                  )}
                </div>

                {filteredNotes.length === 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNote(null);
                      setIsNoteModalOpen(true);
                    }}
                    className="group flex w-full flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-800 bg-[#131221] p-6 text-center transition-all duration-200 hover:scale-[1.008] hover:border-violet-500 hover:bg-[#171629] active:scale-[0.995]"
                  >
                    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-white transition-transform duration-200 group-hover:scale-110">
                      <Plus className="h-6 w-6" />
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {selectedCategory === "All"
                        ? "Create New Note"
                        : `Create ${selectedCategory} Note`}
                    </span>
                    <span className="mt-1 text-xs text-slate-400">
                      Start writing something amazing
                    </span>
                  </button>
                ) : (
                  <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredNotes.map(({ note, category }, index) => (
                      <NoteCard
                        key={note.id}
                        note={note}
                        index={index}
                        category={category}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))}

                    {/* Create New Note Dashed Card */}
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNote(null);
                        setIsNoteModalOpen(true);
                      }}
                      className="group flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-800 bg-[#131221] p-5 text-center transition-all duration-200 hover:scale-[1.015] hover:border-violet-500 hover:bg-[#171629] active:scale-[0.98]"
                    >
                      <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 text-white transition-transform duration-200 group-hover:scale-110">
                        <Plus className="h-5 w-5" />
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {selectedCategory === "All"
                          ? "Create New Note"
                          : `Create ${selectedCategory} Note`}
                      </span>
                      <span className="mt-1 text-xs text-slate-400">
                        Start writing something amazing
                      </span>
                    </button>
                  </div>
                )}
              </section>
            </div>

            {/* Right 4 Columns: Snug Calendar + Taller Multi-Color Quick Access */}
            <aside className="flex flex-col gap-4 xl:col-span-4">
              {/* Snug Calendar Card */}
              <div className="rounded-2xl border border-slate-800 bg-[#161524] p-4 transition-colors duration-200 hover:border-slate-700">
                <div className="mb-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4 text-violet-400" />
                    <h3 className="text-sm font-bold text-white">Calendar</h3>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setCalendarDate(new Date())}
                      className="cursor-pointer rounded-lg border border-slate-800 bg-[#1E1C30] px-2 py-0.5 text-[11px] font-medium text-violet-300 transition-all duration-150 hover:scale-105 hover:border-violet-500 hover:bg-violet-950 active:scale-95"
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCalendarDate(
                          new Date(
                            calendarDate.getFullYear(),
                            calendarDate.getMonth() - 1,
                            1
                          )
                        )
                      }
                      className="cursor-pointer rounded-lg border border-slate-800 bg-[#1E1C30] p-1 text-slate-400 transition-all duration-150 hover:scale-110 hover:border-violet-500 hover:text-white active:scale-95"
                      aria-label="Previous month"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[70px] text-center text-xs font-semibold text-slate-200">
                      {calendarGrid.monthLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setCalendarDate(
                          new Date(
                            calendarDate.getFullYear(),
                            calendarDate.getMonth() + 1,
                            1
                          )
                        )
                      }
                      className="cursor-pointer rounded-lg border border-slate-800 bg-[#1E1C30] p-1 text-slate-400 transition-all duration-150 hover:scale-110 hover:border-violet-500 hover:text-white active:scale-95"
                      aria-label="Next month"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Days of Week Header */}
                <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-medium text-slate-500">
                  <span>Sun</span>
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                </div>

                {/* Compact 5-Row Calendar Days Grid */}
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  {calendarGrid.cells.map((cell, idx) => {
                    const isToday =
                      cell.currentMonth &&
                      cell.day === today.getDate() &&
                      calendarDate.getMonth() === today.getMonth() &&
                      calendarDate.getFullYear() === today.getFullYear();

                    return (
                      <div
                        key={idx}
                        className={`flex h-8 cursor-default items-center justify-center rounded-lg font-medium transition-all duration-150 ${
                          isToday
                            ? "bg-violet-600 font-bold text-white"
                            : cell.currentMonth
                              ? "text-slate-300 hover:bg-[#1E1C30] hover:text-white"
                              : "text-slate-600"
                        }`}
                      >
                        {cell.day}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Taller Multi-Color Icon-Only Quick Access Card */}
              <div className="flex flex-1 flex-col rounded-2xl border border-slate-800 bg-[#161524] p-4 transition-colors duration-200 hover:border-slate-700">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-violet-400" />
                    <h3 className="text-sm font-bold text-white">
                      Quick Access
                    </h3>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {selectedCategory}
                  </span>
                </div>

                {/* Full-Height 3x2 Multi-Color Icon Grid with Hover Scale */}
                <div className="grid flex-1 grid-cols-3 grid-rows-2 gap-2.5">
                  {/* All Notes (Sky Blue) */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setOnlyToday(false);
                    }}
                    title="All Notes"
                    aria-label="All Notes"
                    className={`flex min-h-[64px] cursor-pointer items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105 active:scale-95 ${
                      selectedCategory === "All" && !onlyToday
                        ? "border-sky-400 bg-sky-600 text-white"
                        : "border-sky-800/70 bg-sky-950/60 text-sky-400 hover:border-sky-400 hover:bg-sky-950 hover:text-sky-200"
                    }`}
                  >
                    <Layers className="h-5 w-5" />
                  </button>

                  {/* Work (Violet), School (Indigo), Personal (Emerald), Ideas (Amber) */}
                  {TAG_ICON_LIST.map((tag) => {
                    const isSelected = selectedCategory === tag.name;
                    return (
                      <button
                        key={tag.name}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(tag.name);
                          setOnlyToday(false);
                        }}
                        title={tag.name}
                        aria-label={tag.name}
                        className={`flex min-h-[64px] cursor-pointer items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105 active:scale-95 ${
                          isSelected ? tag.activeStyle : tag.idleStyle
                        }`}
                      >
                        {tag.icon}
                      </button>
                    );
                  })}

                  {/* New Note (Rose/Pink) */}
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNote(null);
                      setIsNoteModalOpen(true);
                    }}
                    title="New Note"
                    aria-label="New Note"
                    className="flex min-h-[64px] cursor-pointer items-center justify-center rounded-xl border border-dashed border-rose-500/70 bg-rose-950/50 text-rose-400 transition-all duration-200 hover:scale-105 hover:border-rose-400 hover:bg-rose-950 hover:text-rose-200 active:scale-95"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      {/* Create / Edit Note Modal */}
      <NoteModal
        isOpen={isNoteModalOpen}
        onClose={handleCloseModal}
        note={editingNote}
        defaultCategory={
          selectedCategory === "All" ? "Work" : selectedCategory
        }
      />

      {/* Delete Confirmation */}
      <DeleteConfirmModal
        isOpen={!!deletingNote}
        onClose={() => setDeletingNote(null)}
        onConfirm={confirmDelete}
        noteTitle={deletingNote?.title || ""}
      />
    </div>
  );
}
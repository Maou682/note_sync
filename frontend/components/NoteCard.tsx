"use client";

import React from "react";
import {
  Edit2,
  Trash2,
  Clock,
  Briefcase,
  GraduationCap,
  User,
  Lightbulb,
} from "lucide-react";
import { Note, NoteCategory } from "@/types";

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (note: Note) => void;
  index: number;
  category?: NoteCategory;
}

const TAG_ICON_STYLES: Record<
  NoteCategory,
  { badge: string; icon: React.ReactNode }
> = {
  Work: {
    badge: "bg-violet-950 text-violet-300 border-violet-800/70",
    icon: <Briefcase className="h-3.5 w-3.5" />,
  },
  School: {
    badge: "bg-indigo-950 text-indigo-300 border-indigo-800/70",
    icon: <GraduationCap className="h-3.5 w-3.5" />,
  },
  Personal: {
    badge: "bg-emerald-950 text-emerald-300 border-emerald-800/70",
    icon: <User className="h-3.5 w-3.5" />,
  },
  Ideas: {
    badge: "bg-amber-950 text-amber-300 border-amber-800/70",
    icon: <Lightbulb className="h-3.5 w-3.5" />,
  },
};

function formatRelativeTime(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();

  const differenceInSeconds = Math.round(
    (date.getTime() - now.getTime()) / 1000
  );

  const formatter = new Intl.RelativeTimeFormat("en", {
    numeric: "auto",
  });

  const units = [
    { unit: "year" as const, seconds: 31536000 },
    { unit: "month" as const, seconds: 2592000 },
    { unit: "week" as const, seconds: 604800 },
    { unit: "day" as const, seconds: 86400 },
    { unit: "hour" as const, seconds: 3600 },
    { unit: "minute" as const, seconds: 60 },
    { unit: "second" as const, seconds: 1 },
  ];

  for (const { unit, seconds } of units) {
    if (Math.abs(differenceInSeconds) >= seconds) {
      return formatter.format(
        Math.round(differenceInSeconds / seconds),
        unit
      );
    }
  }

  return "just now";
}

export function NoteCard({
  note,
  onEdit,
  onDelete,
  category = "Work",
}: NoteCardProps) {
  const formattedDate = formatRelativeTime(note.updatedAt);
  const tagVisual = TAG_ICON_STYLES[category] || TAG_ICON_STYLES.Work;

  return (
    <article
      onClick={() => onEdit(note)}
      className="group flex min-h-[215px] cursor-pointer flex-col justify-between rounded-2xl border border-slate-800 bg-[#161524] p-5 transition-colors hover:border-violet-500"
    >
      <div>
        {/* Top Row: Icon-Only Tag Badge + Hover Actions */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            title={category}
            aria-label={category}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${tagVisual.badge}`}
          >
            {tagVisual.icon}
          </span>

          <div
            className="flex items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onEdit(note)}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-violet-950 hover:text-violet-300"
              title="Edit note"
              aria-label="Edit note"
            >
              <Edit2 className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onDelete(note)}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-950 hover:text-red-400"
              title="Delete note"
              aria-label="Delete note"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="mb-2 line-clamp-1 text-base font-bold text-white group-hover:text-violet-300">
          {note.title || "Untitled Note"}
        </h3>

        {/* Content Preview */}
        <p className="line-clamp-3 whitespace-pre-line text-xs leading-relaxed text-slate-400">
          {note.content || "No content added yet."}
        </p>
      </div>

      {/* Footer Timestamp */}
      <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
          <Clock className="h-3 w-3" />
          Updated {formattedDate}
        </span>
      </div>
    </article>
  );
}
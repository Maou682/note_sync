"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  Briefcase,
  GraduationCap,
  User,
  Lightbulb,
} from "lucide-react";

import { Note, NoteCategory } from "@/types";
import { useNotes } from "@/contexts/NotesContext";

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  note?: Note | null;
  defaultCategory?: NoteCategory;
}

const TAG_OPTIONS: { value: NoteCategory; icon: React.ReactNode }[] = [
  { value: "Work", icon: <Briefcase className="h-4 w-4" /> },
  { value: "School", icon: <GraduationCap className="h-4 w-4" /> },
  { value: "Personal", icon: <User className="h-4 w-4" /> },
  { value: "Ideas", icon: <Lightbulb className="h-4 w-4" /> },
];

export function NoteModal({
  isOpen,
  onClose,
  note,
  defaultCategory = "Work",
}: NoteModalProps) {
  const { createNote, updateNote } = useNotes();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<NoteCategory>(defaultCategory);

  const [errors, setErrors] = useState<{
    title?: string;
    content?: string;
  }>({});

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setCategory(note.category || defaultCategory);
    } else {
      setTitle("");
      setContent("");
      setCategory(defaultCategory);
    }

    setErrors({});
  }, [note, isOpen, defaultCategory]);

  const validate = () => {
    const newErrors: {
      title?: string;
      content?: string;
    } = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.length > 100) {
      newErrors.title = "Title must be less than 100 characters";
    }

    if (!content.trim()) {
      newErrors.content = "Content is required";
    } else if (content.length > 10000) {
      newErrors.content = "Content must be less than 10,000 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    if (note) {
      updateNote(note.id, title.trim(), content.trim(), category);
    } else {
      createNote(title.trim(), content.trim(), category);
    }

    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Solid Dimmed Overlay */}
      <div
        className="absolute inset-0 cursor-pointer bg-black/70"
        onClick={onClose}
      />

      {/* Dark Modal Card */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-800 bg-[#161524] text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 p-5">
          <div>
            <h2 className="text-xl font-bold text-white">
              {note ? "Edit Note" : "New Note"}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {note
                ? "Update the details or tag of your note."
                : "Capture a thought or idea."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl p-2 text-slate-400 transition-all duration-150 hover:scale-110 hover:bg-slate-800 hover:text-white active:scale-95"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          {/* Icon-Only Tag Selector */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Select Tag
            </label>
            <div className="grid grid-cols-4 gap-2.5">
              {TAG_OPTIONS.map((tag) => {
                const isSelected = category === tag.value;
                return (
                  <button
                    key={tag.value}
                    type="button"
                    onClick={() => setCategory(tag.value)}
                    title={tag.value}
                    aria-label={tag.value}
                    className={`flex h-11 cursor-pointer items-center justify-center rounded-xl border transition-all duration-150 hover:scale-105 active:scale-95 ${
                      isSelected
                        ? "border-violet-500 bg-violet-600 text-white"
                        : "border-slate-800 bg-[#1E1C30] text-slate-400 hover:border-violet-500/60 hover:text-white"
                    }`}
                  >
                    {tag.icon}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Title
            </label>

            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter note title..."
              className="w-full rounded-xl border border-slate-800 bg-[#0D0C18] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-violet-500 focus:outline-none"
            />

            {errors.title && (
              <p className="mt-2 text-xs text-red-400">{errors.title}</p>
            )}
          </div>

          {/* Content */}
          <div>
            <label
              htmlFor="content"
              className="mb-2 block text-sm font-medium text-slate-200"
            >
              Content
            </label>

            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note here..."
              rows={6}
              className="w-full resize-none rounded-xl border border-slate-800 bg-[#0D0C18] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-violet-500 focus:outline-none"
            />

            {errors.content && (
              <p className="mt-2 text-xs text-red-400">{errors.content}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 cursor-pointer rounded-xl border border-slate-800 bg-[#1E1C30] px-5 py-2.5 text-sm font-medium text-slate-300 transition-all duration-150 hover:scale-[1.02] hover:bg-slate-800 hover:text-white active:scale-95"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 cursor-pointer rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:scale-[1.02] hover:bg-violet-500 active:scale-95"
            >
              {note ? "Save Changes" : "Create Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
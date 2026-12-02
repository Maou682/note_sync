"use client";

import React, { useEffect } from "react";
import { Trash2, X } from "lucide-react";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  noteTitle: string;
}

export function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  noteTitle,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Solid Dimmed Backdrop */}
      <div
        className="absolute inset-0 cursor-pointer bg-black/75"
        onClick={onClose}
      />

      {/* Standard Compact Dark Dialog */}
      <div className="relative w-full max-w-sm rounded-2xl border border-slate-800 bg-[#161524] p-6 text-slate-100">
        {/* Top Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 cursor-pointer rounded-lg p-1.5 text-slate-400 transition-all duration-150 hover:scale-110 hover:bg-[#1E1C30] hover:text-white active:scale-95"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Trash Icon Badge */}
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-950 text-red-400">
          <Trash2 className="h-5 w-5" />
        </div>

        {/* Standard Title & Message */}
        <div className="text-center">
          <h2 className="text-lg font-bold text-white">Delete Note?</h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-white">
              &ldquo;{noteTitle || "Untitled Note"}&rdquo;
            </span>
            ? This action cannot be undone.
          </p>
        </div>

        {/* Two Action Buttons */}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 cursor-pointer rounded-xl border border-slate-800 bg-[#1E1C30] px-4 py-2.5 text-sm font-medium text-slate-300 transition-all duration-150 hover:scale-[1.03] hover:border-purple-500/60 hover:bg-[#25233B] hover:text-white active:scale-95"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 cursor-pointer rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:scale-[1.03] hover:bg-red-500 active:scale-95"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
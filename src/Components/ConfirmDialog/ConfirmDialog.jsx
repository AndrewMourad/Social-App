import React from "react";

export default function ConfirmDialog({
  title,
  message,
  confirmText = "Confirm",
  isLoading = false,
  onConfirm,
  onCancel,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
      <div className="bg-white border-base border-ink shadow-hard-lg w-full max-w-sm p-5">
        <h3 className="font-space font-bold text-lg text-ink mb-2">{title}</h3>
        <p className="font-inter text-sm text-ink mb-5">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="interactive-on-white px-4 py-2 font-space font-bold text-sm bg-white text-ink disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="interactive-on-white px-4 py-2 font-space font-bold text-sm bg-pink text-ink disabled:opacity-40"
          >
            {isLoading ? "Deleting..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

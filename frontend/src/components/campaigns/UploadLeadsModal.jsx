"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * Responsive slide-up (mobile) / centered dialog (desktop) modal for batch CSV/Excel lead uploads.
 */
export function UploadLeadsModal({ open, onClose }) {
  const [submitState, setSubmitState] = useState("idle");

  useEffect(() => {
    if (!open) {
      setSubmitState("idle");
    }
  }, [open]);

  useEffect(() => {
    if (submitState === "queuing") {
      const timer = setTimeout(() => setSubmitState("dispatched"), 800);
      return () => clearTimeout(timer);
    }
    if (submitState === "dispatched") {
      const timer = setTimeout(onClose, 500);
      return () => clearTimeout(timer);
    }
  }, [submitState, onClose]);

  if (!open) return null;

  const confirmButtonLabel =
    submitState === "queuing"
      ? "Queuing..."
      : submitState === "dispatched"
        ? "Dispatched!"
        : "Start Calling";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-leads-modal-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 transition-opacity"
    >
      <div className="w-full max-w-md lux-card-elevated bg-surface-container p-5 rounded-t-2xl sm:rounded-2xl flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="contact_phone" className="text-primary text-[22px]" />
            <span
              id="upload-leads-modal-title"
              className="font-headline-sm text-headline-sm text-on-surface"
            >
              Batch Lead Upload
            </span>
          </div>
          <button
            type="button"
            aria-label="Close upload modal"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container-highest border border-white/[0.08] flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <Icon name="close" className="text-[18px]" />
          </button>
        </div>

        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Drop an Excel/CSV file with 10-digit Indian phone numbers (`+91`).
          VOXORA will scrub DND registrations in real-time.
        </p>

        <div className="p-6 rounded-xl lux-inset border-dashed border-white/15 flex flex-col items-center justify-center text-center space-y-2">
          <Icon name="cloud_upload" className="text-[32px] text-primary" />
          <span className="font-body-md text-body-md text-on-surface font-medium">
            Tap to select .csv file
          </span>
          <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant">
            Max 50,000 leads per batch
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
            Assign Default AI Agent
          </label>
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-high border border-white/[0.07]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="font-body-md text-body-md text-on-surface font-medium">
                Priya • Hindi/Hinglish Sales
              </span>
            </div>
            <Icon name="expand_more" className="text-[18px] text-outline" />
          </div>
        </div>

        <div className="flex items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-surface-container-highest border border-white/[0.07] text-on-surface font-body-md text-body-md"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={submitState !== "idle"}
            onClick={() => setSubmitState("queuing")}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-body-md text-body-md font-semibold disabled:opacity-70 shadow-[0_8px_20px_-4px_rgba(97,139,255,0.45)]"
          >
            {confirmButtonLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

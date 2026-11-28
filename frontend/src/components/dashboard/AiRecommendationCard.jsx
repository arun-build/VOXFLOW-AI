"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

/**
 * Highlighted AI recommendation banner with one-tap line allocation action.
 */
export function AiRecommendationCard() {
  const [applied, setApplied] = useState(false);

  return (
    <div className="p-4 sm:p-5 rounded-2xl lux-card-elevated bg-gradient-to-br from-surface-container/95 via-surface-container-low/95 to-primary/[0.08] relative overflow-hidden">
      <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/15 rounded-full blur-2xl pointer-events-none" />
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
          <Icon name="bolt" className="text-[19px]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-label-caps text-label-caps text-primary tracking-wider uppercase">
              AI Recommendation • Peak Traffic
            </span>
            <span className="font-label-mono-sm text-[10px] text-on-surface-variant flex-shrink-0">
              2m ago
            </span>
          </div>
          <p className="font-body-sm sm:text-body-md text-body-sm text-on-surface leading-relaxed">
            Lead velocity jumped{" "}
            <span className="text-secondary font-semibold">+24%</span> after
            shifting Hindi follow-up calls to 11:30 AM IST.
          </p>
          <div className="mt-3 flex items-center justify-between gap-3 pt-2.5 border-t border-white/[0.06]">
            <span className="font-label-caps text-[10px] sm:text-[11px] text-on-surface-variant truncate">
              Suggestion: Allocate +3 lines to Payment Reminder Agent
            </span>
            <button
              type="button"
              onClick={() => setApplied(true)}
              className={`px-3 py-1.5 rounded-lg font-label-caps text-[11px] uppercase font-bold transition-all flex-shrink-0 ${
                applied
                  ? "bg-secondary text-on-secondary shadow-[0_0_16px_rgba(69,234,200,0.4)]"
                  : "bg-primary text-on-primary hover:bg-primary-container shadow-[0_4px_14px_rgba(97,139,255,0.35)]"
              }`}
            >
              {applied ? "Applied" : "Apply"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

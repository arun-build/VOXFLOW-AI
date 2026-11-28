"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { AUDITION_WAVEFORM_BARS } from "@/data/agents";

/**
 * Interactive audition banner allowing users to preview Arjun's Hinglish neural audio sample.
 */
export function QuickAuditionBanner() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl lux-card-elevated bg-gradient-to-br from-surface-container/95 via-surface-container-low/95 to-secondary/[0.08] p-4 sm:p-5">
      <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-secondary-container/15 blur-2xl pointer-events-none" />
      <div className="flex items-start sm:items-center justify-between gap-3 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-container-highest border border-secondary/25 flex items-center justify-center text-secondary shadow-sm flex-shrink-0">
            <Icon name="graphic_eq" className="text-[20px]" filled />
          </div>
          <div>
            <span className="inline-block px-2 py-0.5 rounded-full bg-secondary-container/15 border border-secondary/25 text-secondary font-label-caps text-[10px] uppercase">
              Quick Audition
            </span>
            <p className="font-headline-sm text-headline-sm text-on-surface mt-1 leading-snug">
              Hear Arjun negotiate in Hinglish?
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className={`h-9 px-3.5 rounded-xl font-label-caps text-label-caps uppercase font-semibold flex items-center gap-1.5 active:scale-95 transition-all flex-shrink-0 ${
            isPlaying
              ? "bg-error-container text-on-error-container shadow-sm"
              : "bg-secondary text-on-secondary shadow-[0_6px_18px_-4px_rgba(69,234,200,0.5)] hover:opacity-95"
          }`}
        >
          <Icon
            name={isPlaying ? "stop" : "play_arrow"}
            className="text-[16px]"
            filled={!isPlaying}
          />
          <span>{isPlaying ? "Stop" : "Demo Call"}</span>
        </button>
      </div>

      {isPlaying && (
        <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-col gap-2.5 relative z-10">
          <div className="flex items-center justify-between text-on-surface-variant font-label-mono-sm text-label-mono-sm">
            <div className="flex items-center gap-1.5 text-secondary">
              <span className="w-2 h-2 rounded-full bg-secondary animate-ping" />
              <span>Streaming Neural Audio (Vikram-v2.1)</span>
            </div>
            <span>00:14 / 00:30</span>
          </div>

          <div className="h-8 w-full flex items-center gap-0.5 px-2 lux-inset rounded-xl overflow-hidden">
            {AUDITION_WAVEFORM_BARS.map((bar, index) => (
              <div
                key={index}
                className={`w-1 rounded-full ${bar.colorClass} ${bar.heightClass} ${
                  bar.pulse ? "animate-pulse" : ""
                }`}
                style={
                  bar.delayMs ? { animationDelay: `${bar.delayMs}ms` } : undefined
                }
              />
            ))}
          </div>

          <p className="font-body-sm text-body-sm text-on-surface-variant italic truncate">
            &ldquo;Namaste Sharma ji, aapka ₹4,200 ka EMI over-due tha...&rdquo;
          </p>
        </div>
      )}
    </div>
  );
}

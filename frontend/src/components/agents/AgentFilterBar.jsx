"use client";

import { AGENT_FILTER_OPTIONS } from "@/data/agents";

/**
 * Responsive filter chip strip for filtering AI voice agents by status or capability.
 */
export function AgentFilterBar({ activeFilter, counts, onSelectFilter }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1 no-scrollbar">
      {AGENT_FILTER_OPTIONS.map((option) => {
        const isActive = activeFilter === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelectFilter(option.id)}
            className={`flex-shrink-0 h-8 px-3.5 rounded-full font-label-caps text-label-caps uppercase flex items-center gap-1.5 transition-all border ${
              isActive
                ? "bg-primary-container text-on-primary-container border-primary/40 shadow-[0_6px_18px_-6px_rgba(97,139,255,0.6)]"
                : "bg-surface-container-low/90 border-white/[0.07] text-on-surface-variant hover:text-on-surface hover:border-white/20"
            }`}
          >
            {option.showActiveDot && (
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            )}
            <span>{option.label}</span>
            <span
              className={`w-4 h-4 rounded-full flex items-center justify-center font-label-mono-sm text-[10px] ${
                isActive
                  ? "bg-on-primary-container/20"
                  : "bg-surface-container-highest"
              }`}
            >
              {counts[option.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

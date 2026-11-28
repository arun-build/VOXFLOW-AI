"use client";

import { CAMPAIGN_FILTER_TABS } from "@/data/campaigns";

/**
 * Responsive status filter pills for All, In Progress, Scheduled, and Completed campaigns.
 */
export function CampaignFilterTabs({ activeFilter, onSelectFilter }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap no-scrollbar py-0.5">
      {CAMPAIGN_FILTER_TABS.map((tab) => {
        const isActive = activeFilter === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectFilter(tab.id)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label-mono-sm text-label-mono-sm flex-shrink-0 transition-all border ${
              isActive
                ? "bg-primary text-on-primary border-primary/50 shadow-[0_6px_18px_-6px_rgba(97,139,255,0.6)]"
                : "bg-surface-container-low/90 border-white/[0.07] text-on-surface-variant hover:text-on-surface hover:border-white/20"
            }`}
          >
            {tab.hasDot && (
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            )}
            <span>{tab.label}</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                isActive ? "bg-on-primary/20" : "bg-surface-container-highest"
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

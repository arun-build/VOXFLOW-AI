"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { CampaignsHeader } from "@/components/campaigns/CampaignsHeader";
import { CampaignTelemetryBar } from "@/components/campaigns/CampaignTelemetryBar";
import { CampaignFilterTabs } from "@/components/campaigns/CampaignFilterTabs";
import { CampaignCard } from "@/components/campaigns/CampaignCard";
import { UploadLeadsModal } from "@/components/campaigns/UploadLeadsModal";
import { INITIAL_CAMPAIGNS } from "@/data/campaigns";

/**
 * Interactive Calling Campaigns view with responsive grid, status filtering, pause toggles, and batch CSV upload modal.
 */
export function CampaignsView() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [pausedIds, setPausedIds] = useState({});
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const visibleCampaigns = useMemo(() => {
    if (activeFilter === "all") return INITIAL_CAMPAIGNS;
    return INITIAL_CAMPAIGNS.filter((c) => c.status === activeFilter);
  }, [activeFilter]);

  const togglePause = (campaignId) => {
    setPausedIds((prev) => ({ ...prev, [campaignId]: !prev[campaignId] }));
  };

  return (
    <div className="flex flex-col w-full space-y-5 pb-6">
      <CampaignsHeader onLaunchClick={() => setUploadModalOpen(true)} />
      <CampaignTelemetryBar />
      <CampaignFilterTabs
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
      />

      {visibleCampaigns.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {visibleCampaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
              isPaused={Boolean(pausedIds[campaign.id])}
              onTogglePause={togglePause}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-10 rounded-2xl lux-card text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-outline">
            <Icon name="filter_list_off" className="text-[24px]" />
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-on-surface">
              No campaigns found
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              There are no calls scheduled in this specific segment.
            </span>
          </div>
        </div>
      )}

      {/* Responsive Quick Upload CTA */}
      <div className="sticky bottom-20 lg:bottom-6 z-30 flex items-center justify-end w-full">
        <button
          type="button"
          onClick={() => setUploadModalOpen(true)}
          className="flex items-center justify-center gap-2.5 w-full md:w-auto md:px-6 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-primary to-primary-container text-on-primary shadow-[0_12px_28px_-4px_rgba(97,139,255,0.55)] hover:opacity-95 active:scale-[0.98] transition-all group"
        >
          <Icon
            name="upload_file"
            className="text-[20px] group-hover:rotate-12 transition-transform"
          />
          <span className="font-headline-sm text-[15px] font-semibold tracking-tight">
            Upload CSV &amp; Dispatch Campaign
          </span>
          <span className="px-2 py-0.5 rounded bg-on-primary/20 font-label-mono-sm text-[10px] uppercase tracking-wider">
            Instant
          </span>
        </button>
      </div>

      <UploadLeadsModal
        open={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
      />
    </div>
  );
}

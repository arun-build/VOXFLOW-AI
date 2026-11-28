"use client";

import { Icon } from "@/components/ui/Icon";
import { LanguageBadge } from "@/components/ui/LanguageBadge";

const CATEGORY_ICON_COLOR = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
  neutral: "text-on-surface-variant",
};

function StatusBadge({ campaign }) {
  if (campaign.status === "running") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/15 border border-secondary/25 text-secondary font-label-caps text-[10px] tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
        {campaign.statusLabel}
      </span>
    );
  }
  if (campaign.status === "scheduled") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/25 text-primary font-label-caps text-[10px] tracking-wider uppercase">
        <Icon name="schedule" className="text-[12px]" />
        {campaign.statusLabel}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-highest border border-white/[0.08] text-on-surface-variant font-label-caps text-[10px] tracking-wider uppercase">
      <Icon name="done_all" className="text-[12px] text-secondary" />
      {campaign.statusLabel}
    </span>
  );
}

/**
 * Campaign card supporting running, scheduled, and completed states with inline pause/resume control.
 */
export function CampaignCard({ campaign, isPaused, onTogglePause }) {
  const isRunning = campaign.status === "running";
  const isCompleted = campaign.status === "completed";

  return (
    <div
      className={`flex flex-col justify-between p-4 sm:p-5 rounded-2xl lux-card-elevated lux-card-interactive space-y-3.5 relative overflow-hidden ${
        isCompleted ? "opacity-85" : ""
      }`}
    >
      {isRunning && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-secondary via-primary to-secondary" />
      )}

      {/* Title & Status */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <StatusBadge campaign={campaign} />
            <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant">
              {campaign.code}
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1.5 truncate font-semibold">
            {campaign.title}
          </h2>
        </div>

        <span
          className={`p-2 rounded-xl bg-surface-container-highest border border-white/[0.07] shrink-0 ${
            isCompleted ? "text-outline" : CATEGORY_ICON_COLOR[campaign.categoryTone]
          }`}
        >
          <Icon name={campaign.categoryIcon} className="text-[18px]" />
        </span>
      </div>

      {/* Assigned Agent & Languages */}
      <div className="flex items-center justify-between p-3 rounded-xl lux-inset">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            alt={campaign.agentName}
            className="w-8 h-8 rounded-full object-cover ring-1 ring-white/15 shrink-0"
            src={campaign.agentAvatarUrl}
          />
          <div className="flex flex-col min-w-0">
            <span className="font-body-md text-body-md text-on-surface font-medium truncate">
              {campaign.agentName}
            </span>
            <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant truncate">
              {campaign.agentRole}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {campaign.dialects.map((dialect) => (
            <LanguageBadge key={dialect} code={dialect} />
          ))}
        </div>
      </div>

      {/* Progress Bar (Running campaigns) */}
      {campaign.progress && (
        <div className="flex flex-col space-y-1.5">
          <div className="flex items-center justify-between font-label-mono-sm text-label-mono-sm">
            <span className="text-on-surface">{campaign.progress.summary}</span>
            <span className="text-secondary font-semibold">
              {Math.round(campaign.progress.percent)}% Complete
            </span>
          </div>
          <div className="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-secondary to-primary h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${campaign.progress.percent}%` }}
            />
          </div>
        </div>
      )}

      {/* Metrics Grid (Running / Completed campaigns) */}
      {campaign.metrics && (
        <div className="grid grid-cols-2 gap-2.5 pt-0.5">
          <div className="flex flex-col p-2.5 rounded-xl bg-surface-container-high/80 border border-white/[0.06]">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              {campaign.metrics.leftLabel}
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="font-headline-sm text-[16px] text-on-surface font-semibold">
                {campaign.metrics.leftValue}
              </span>
              {campaign.metrics.leftBadge && (
                <span className="font-label-mono-sm text-label-mono-sm text-secondary font-medium">
                  {campaign.metrics.leftBadge}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col p-2.5 rounded-xl bg-surface-container-high/80 border border-white/[0.06]">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              {campaign.metrics.rightLabel}
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span
                className={`font-headline-sm text-[16px] font-semibold ${
                  campaign.metrics.rightTone === "secondary"
                    ? "text-secondary"
                    : "text-primary"
                }`}
              >
                {campaign.metrics.rightValue}
              </span>
              {campaign.metrics.rightBadge && (
                <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant font-medium">
                  {campaign.metrics.rightBadge}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Schedule Metadata (Scheduled campaigns) */}
      {campaign.scheduleMeta && (
        <div className="p-3 rounded-xl bg-surface-container-high/80 border border-white/[0.06] flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-body-sm font-body-sm">
            <span className="text-on-surface-variant">Dispatches:</span>
            <span className="text-primary font-medium">
              {campaign.scheduleMeta.dispatchTime}
            </span>
          </div>
          <div className="flex items-center justify-between font-label-mono-sm text-label-mono-sm">
            <span className="text-on-surface-variant">Target Audience:</span>
            <span className="text-on-surface">
              {campaign.scheduleMeta.targetAudience}
            </span>
          </div>
          <div className="flex items-center justify-between font-label-mono-sm text-label-mono-sm">
            <span className="text-on-surface-variant">Expected Run:</span>
            <span className="text-on-surface">
              {campaign.scheduleMeta.expectedRun}
            </span>
          </div>
        </div>
      )}

      {/* Card Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
        <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant flex items-center gap-1.5">
          {campaign.footerLeftIcon && (
            <Icon
              name={campaign.footerLeftIcon}
              className={`text-[15px] ${
                campaign.status === "scheduled" ||
                campaign.footerLeftIcon === "wifi_calling_3"
                  ? "text-secondary"
                  : "text-outline"
              }`}
            />
          )}
          <span>{campaign.footerLeftText}</span>
        </span>

        <div className="flex items-center gap-2">
          {isRunning && (
            <button
              type="button"
              onClick={() => onTogglePause(campaign.id)}
              className={`px-2.5 py-1.5 rounded-lg bg-surface-container-highest border border-white/[0.07] hover:bg-surface-bright font-body-sm text-body-sm transition-colors flex items-center gap-1 ${
                isPaused ? "text-secondary" : "text-on-surface"
              }`}
            >
              <Icon
                name={isPaused ? "play_arrow" : "pause"}
                className="text-[16px]"
              />
              <span>{isPaused ? "Resume" : "Pause"}</span>
            </button>
          )}

          {campaign.primaryActionLabel === "Live Stream" && (
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg bg-primary-container/20 border border-primary/25 text-primary hover:bg-primary-container/30 font-body-sm text-body-sm transition-colors flex items-center gap-1 shadow-sm"
            >
              <Icon name="graphic_eq" className="text-[16px]" />
              <span>Live Stream</span>
            </button>
          )}

          {campaign.primaryActionLabel === "Details" && (
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg bg-surface-container-high border border-white/[0.07] hover:bg-surface-container-highest text-on-surface font-body-sm text-body-sm transition-colors flex items-center gap-1"
            >
              <span>Details</span>
              <Icon name="arrow_forward" className="text-[15px]" />
            </button>
          )}

          {campaign.primaryActionLabel === "Edit" && (
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg bg-surface-container-highest border border-white/[0.07] hover:bg-surface-bright text-on-surface font-body-sm text-body-sm transition-colors"
            >
              Edit
            </button>
          )}

          {campaign.primaryActionLabel === "Analytics" && (
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg bg-surface-container-high border border-white/[0.07] hover:bg-surface-container-highest text-on-surface font-body-sm text-body-sm transition-colors flex items-center gap-1"
            >
              <Icon name="insights" className="text-[16px]" />
              <span>Analytics</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

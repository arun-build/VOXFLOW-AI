import Link from "next/link";
import { ACTIVE_CAMPAIGN_SUMMARIES } from "@/data/dashboard";

const BADGE_CLASSES = {
  secondary: "bg-secondary-container/15 border border-secondary/25 text-secondary",
  primary: "bg-primary/15 border border-primary/25 text-primary",
  tertiary: "bg-tertiary-container/20 border border-tertiary/25 text-tertiary",
};

const TEXT_CLASSES = {
  secondary: "text-secondary",
  primary: "text-primary",
  tertiary: "text-tertiary",
};

function CircularProgress({ percent, tone }) {
  return (
    <div className="relative w-9 h-9 flex items-center justify-center flex-shrink-0">
      <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
        <path
          className="text-surface-container-highest"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
        />
        <path
          className={TEXT_CLASSES[tone]}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          strokeDasharray={`${percent}, 100`}
          strokeLinecap="round"
          strokeWidth="3.2"
        />
      </svg>
      <span className="absolute font-label-mono-sm text-[9px] font-semibold text-on-surface">
        {percent}%
      </span>
    </div>
  );
}

function ActiveCampaignCard({ campaign }) {
  return (
    <div className="w-72 md:w-full p-4 rounded-2xl lux-card-elevated lux-card-interactive flex flex-col justify-between flex-shrink-0 relative overflow-hidden">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <span
            className={`px-2.5 py-0.5 rounded-full font-label-caps text-[10px] uppercase ${BADGE_CLASSES[campaign.categoryTone]}`}
          >
            {campaign.category}
          </span>
          <CircularProgress
            percent={campaign.progress}
            tone={campaign.categoryTone}
          />
        </div>
        <h3 className="font-headline-sm text-body-lg text-on-surface font-semibold truncate">
          {campaign.title}
        </h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
          {campaign.agentName}
        </p>
      </div>

      <div className="mt-4 pt-2.5 flex items-center justify-between border-t border-white/[0.06] text-on-surface-variant font-label-mono-sm text-[11px]">
        <span>{campaign.progressLabel}</span>
        <span className={`${TEXT_CLASSES[campaign.categoryTone]} font-medium`}>
          {campaign.outcomeLabel}
        </span>
      </div>
    </div>
  );
}

/**
 * Horizontal slider on mobile that expands into a responsive 3-column luxury grid on tablet/desktop.
 */
export function ActiveCampaignsSlider() {
  return (
    <div className="flex flex-col space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Active Campaigns
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-surface-container border border-white/[0.07] font-label-mono-sm text-[10px] text-on-surface-variant">
            3 Running
          </span>
        </div>
        <Link
          href="/campaigns"
          className="font-label-caps text-label-caps text-primary hover:text-primary-fixed transition-colors uppercase tracking-wider"
        >
          View All →
        </Link>
      </div>

      <div className="flex gap-3.5 overflow-x-auto no-scrollbar py-1 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible">
        {ACTIVE_CAMPAIGN_SUMMARIES.map((campaign) => (
          <ActiveCampaignCard key={campaign.id} campaign={campaign} />
        ))}
      </div>
    </div>
  );
}

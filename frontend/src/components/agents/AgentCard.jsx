"use client";

import { Icon } from "@/components/ui/Icon";
import { LanguageBadge } from "@/components/ui/LanguageBadge";

const ROLE_BADGE_CLASSES = {
  secondary: "text-secondary border-secondary/20 bg-secondary/10",
  primary: "text-primary border-primary/20 bg-primary/10",
  tertiary: "text-tertiary border-tertiary/20 bg-tertiary/10",
  neutral: "text-outline border-white/10 bg-surface-container-highest",
};

const METRIC_TONE_CLASSES = {
  secondary: "text-secondary",
  primary: "text-primary",
  tertiary: "text-tertiary",
  neutral: "text-on-surface",
};

/**
 * Displays an individual AI voice agent's persona, dialects, live status toggle, and telemetry.
 */
export function AgentCard({ agent, onToggleActive, onOpenTestCall }) {
  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 space-y-3.5 lux-card-elevated lux-card-interactive flex flex-col justify-between ${
        agent.active ? "" : "opacity-80"
      }`}
    >
      {/* Header: Avatar, Persona Name & Pause Switch */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative flex-shrink-0">
            <img
              alt={agent.avatarAlt}
              className={`w-12 h-12 rounded-xl object-cover ring-1 ring-white/15 ${
                agent.active ? "" : "grayscale-[30%]"
              }`}
              src={agent.avatarUrl}
            />
            <span
              className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full ring-2 ring-surface ${
                agent.active
                  ? "bg-secondary shadow-[0_0_8px_rgba(69,234,200,0.85)]"
                  : "bg-outline"
              }`}
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h2 className="font-headline-sm text-headline-sm text-on-surface truncate">
                {agent.name}
              </h2>
              <span
                className={`px-2 py-0.5 rounded-full border font-label-caps text-[10px] uppercase ${ROLE_BADGE_CLASSES[agent.roleTone]}`}
              >
                {agent.roleBadge}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant truncate mt-0.5">
              {agent.voiceDescription}
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label={`Toggle ${agent.name} active state`}
          aria-pressed={agent.active}
          onClick={() => onToggleActive(agent.id)}
          className={`w-10 h-6 rounded-full p-0.5 transition-colors relative flex-shrink-0 border ${
            agent.active
              ? "bg-secondary-container/35 border-secondary/35"
              : "bg-surface-container-highest border-white/10"
          }`}
        >
          <span
            className={`block w-4.5 h-4.5 w-[18px] h-[18px] rounded-full shadow transform transition-transform ${
              agent.active
                ? "translate-x-4 bg-secondary"
                : "translate-x-0 bg-outline"
            }`}
          />
        </button>
      </div>

      {/* Dialects & Capability Tag */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {agent.dialects.map((dialect) => (
          <LanguageBadge key={dialect} code={dialect} muted={!agent.active} />
        ))}
        <span className="text-outline text-[12px] font-label-mono-sm ml-auto">
          {agent.capabilityTag}
        </span>
      </div>

      {/* Telemetry Stats Panel */}
      <div className="grid grid-cols-2 gap-2.5 p-3 rounded-xl lux-inset">
        <div>
          <span className="block font-label-caps text-label-caps text-on-surface-variant uppercase">
            {agent.metricOneLabel}
          </span>
          <span className="font-headline-sm text-headline-sm text-on-surface">
            {agent.metricOneValue}
          </span>
        </div>
        <div>
          <span className="block font-label-caps text-label-caps text-on-surface-variant uppercase">
            {agent.metricTwoLabel}
          </span>
          <div className="flex items-center gap-1">
            <span
              className={`font-headline-sm text-headline-sm ${
                agent.active
                  ? METRIC_TONE_CLASSES[agent.metricTwoTone]
                  : "text-on-surface"
              }`}
            >
              {agent.metricTwoValue}
            </span>
            {agent.metricTwoIcon && (
              <Icon
                name={agent.metricTwoIcon}
                className={`text-[16px] ${METRIC_TONE_CLASSES[agent.metricTwoTone]}`}
              />
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 pt-0.5">
        <button
          type="button"
          onClick={() => onOpenTestCall(agent)}
          className="flex-1 h-9 rounded-xl bg-surface-container-high hover:bg-surface-bright border border-white/[0.07] hover:border-secondary/35 text-on-surface font-label-caps text-label-caps uppercase flex items-center justify-center gap-1.5 transition-all"
        >
          <Icon name="call" className="text-[16px] text-secondary" />
          <span>Test Call</span>
        </button>
        <button
          type="button"
          className="flex-1 h-9 rounded-xl bg-surface-container-high hover:bg-surface-bright border border-white/[0.07] hover:border-primary/35 text-on-surface font-label-caps text-label-caps uppercase flex items-center justify-center gap-1.5 transition-all"
        >
          <Icon name="tune" className="text-[16px] text-outline" />
          <span>Configure</span>
        </button>
      </div>
    </div>
  );
}

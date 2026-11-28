import { Icon } from "@/components/ui/Icon";
import { TRANSCRIPT_TURNS } from "@/data/calls";

const TAG_VARIANT_CLASSES = {
  "pill-ai": "px-2 py-0.5 rounded-full bg-primary-container/20 text-primary text-[10px]",
  "pill-customer":
    "px-2 py-0.5 rounded-full bg-secondary-container/20 text-secondary text-[10px]",
  latency: "text-secondary text-[11px] font-semibold",
  agreement: "text-secondary text-[10px] font-semibold",
};

function SpeechTurnBubble({ turn }) {
  const isAi = turn.speaker === "ai";

  return (
    <div
      className={`flex flex-col space-y-1.5 ${isAi ? "items-end" : "items-start"}`}
    >
      <div
        className={`flex items-center gap-1.5 text-on-surface-variant font-label-mono-sm text-label-mono-sm ${
          isAi ? "pr-1" : "pl-1"
        }`}
      >
        <span className={`font-semibold ${isAi ? "text-primary" : "text-secondary"}`}>
          {turn.speakerLabel}
        </span>
        <span>• {turn.timestamp}</span>
        <span className={TAG_VARIANT_CLASSES[turn.tagVariant]}>
          {turn.tagLabel}
        </span>
      </div>

      <div
        className={`max-w-[90%] sm:max-w-[82%] rounded-2xl p-3.5 text-on-surface shadow-sm text-body-sm sm:text-body-md leading-relaxed border ${
          isAi
            ? "rounded-tr-xs bg-surface-container/95 border-primary/15"
            : "rounded-tl-xs bg-surface-container-high/95 border-white/[0.08]"
        }`}
      >
        {turn.segments.map((segment, index) => {
          if (segment.highlight === "primary") {
            return (
              <span key={index} className="text-primary font-medium">
                {segment.text}
              </span>
            );
          }
          if (segment.highlight === "secondary") {
            return (
              <span key={index} className="text-secondary font-semibold">
                {segment.text}
              </span>
            );
          }
          return <span key={index}>{segment.text}</span>;
        })}
      </div>
    </div>
  );
}

/**
 * Bilingual Hinglish/English speech turn transcript feed with ASR accuracy and latency telemetry.
 */
export function TranscriptFeed() {
  return (
    <div className="rounded-2xl lux-card p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <Icon name="record_voice_over" className="text-secondary text-[20px]" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Live Speech Turn
          </h2>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-surface-container border border-white/[0.07] font-label-mono-sm text-label-mono-sm text-on-surface-variant">
          {TRANSCRIPT_TURNS.length} turns • 99.4% ASR
        </span>
      </div>

      <div className="space-y-4">
        {TRANSCRIPT_TURNS.map((turn) => (
          <SpeechTurnBubble key={turn.id} turn={turn} />
        ))}
      </div>
    </div>
  );
}

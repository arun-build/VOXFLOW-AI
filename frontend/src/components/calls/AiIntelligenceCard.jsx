import { Icon } from "@/components/ui/Icon";
import { CALL_DETAILS } from "@/data/calls";

/**
 * Displays AI-extracted sentiment score, purchase intent, and executive deal takeaways.
 */
export function AiIntelligenceCard() {
  return (
    <div className="rounded-2xl lux-card p-4 sm:p-5 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon name="psychology" className="text-primary text-[20px]" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            AI Intelligence
          </h2>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-secondary-container/15 border border-secondary/25 text-secondary font-label-mono-sm text-label-mono-sm font-semibold flex items-center gap-1">
          <Icon name="verified" className="text-[13px] text-secondary" />
          High Confidence
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="p-3 rounded-xl bg-surface-container/90 border border-white/[0.06] flex flex-col justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
            Sentiment Score
          </span>
          <div className="flex items-center gap-1.5 mt-1.5">
            <Icon
              name="sentiment_very_satisfied"
              className="text-secondary text-[20px]"
            />
            <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              {CALL_DETAILS.sentimentScore}
            </span>
          </div>
          <span className="font-label-mono-sm text-label-mono-sm text-secondary truncate mt-0.5">
            {CALL_DETAILS.sentimentNote}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-surface-container/90 border border-white/[0.06] flex flex-col justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
            Detected Intent
          </span>
          <div className="flex items-center gap-1.5 mt-1.5">
            <Icon
              name="shopping_cart_checkout"
              className="text-primary text-[20px]"
            />
            <span className="font-body-md text-body-md text-on-surface font-semibold truncate">
              {CALL_DETAILS.detectedIntent}
            </span>
          </div>
          <span className="font-label-mono-sm text-label-mono-sm text-primary truncate mt-0.5">
            {CALL_DETAILS.intentSublabel}
          </span>
        </div>
      </div>

      <div className="p-3.5 rounded-xl lux-inset space-y-2">
        <div className="flex items-center gap-1.5">
          <Icon name="summarize" className="text-primary text-[16px]" />
          <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider font-semibold">
            Key Deal Takeaways
          </span>
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          Customer is automating{" "}
          <span className="text-on-surface font-semibold">
            1,500 monthly reminder calls
          </span>{" "}
          for their commercial fleet drivers. Monthly budget of{" "}
          <span className="text-secondary font-semibold font-label-mono-sm">
            ₹45,000/mo
          </span>{" "}
          pre-approved. Requested architecture demo with engineering head on
          Friday at 4:00 PM IST.
        </p>
      </div>
    </div>
  );
}

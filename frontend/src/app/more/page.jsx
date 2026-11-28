import { AppShell } from "@/components/layout/AppShell";
import { Icon } from "@/components/ui/Icon";

const WORKSPACE_SECTIONS = [
  {
    title: "SIP Trunks & Telephony",
    subtitle: "+91 E.164 Carrier Routing • 99.98% SLA",
    icon: "settings_phone",
    badge: "Healthy",
    tone: "secondary",
  },
  {
    title: "TRAI DND & Compliance",
    subtitle: "Automated real-time scrubbing enabled",
    icon: "verified_user",
    badge: "Active",
    tone: "secondary",
  },
  {
    title: "CRM & Webhook Integrations",
    subtitle: "HubSpot CRM, Google Calendar, WhatsApp Cloud",
    icon: "hub",
    badge: "3 Linked",
    tone: "primary",
  },
  {
    title: "Billing & Concurrency Quota",
    subtitle: "50 concurrent channels • INR (₹) wallet",
    icon: "currency_rupee",
    badge: "Pro Tier",
    tone: "tertiary",
  },
];

const BADGE_CLASSES = {
  secondary: "bg-secondary-container/15 border-secondary/25 text-secondary",
  primary: "bg-primary/15 border-primary/25 text-primary",
  tertiary: "bg-tertiary-container/20 border-tertiary/25 text-tertiary",
};

export default function MorePage() {
  return (
    <AppShell screenTitle="Workspace Settings">
      <div className="flex flex-col w-full space-y-5 pt-1">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="font-headline-lg-mobile sm:text-[30px] sm:leading-[38px] text-headline-lg-mobile text-on-surface tracking-tight font-semibold">
              Workspace &amp; Telephony
            </h1>
            <p className="font-body-sm sm:text-body-md text-body-sm text-on-surface-variant mt-0.5">
              Acme FinTech India • Configuration &amp; compliance
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full lux-card font-label-mono-sm text-label-mono-sm text-secondary self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            Enterprise Pro • Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {WORKSPACE_SECTIONS.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl lux-card-elevated lux-card-interactive flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-surface-container-high border border-white/[0.08] flex items-center justify-center text-primary shrink-0">
                  <Icon name={item.icon} className="text-[22px]" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-body-md text-body-lg text-on-surface font-semibold truncate">
                    {item.title}
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full border font-label-mono-sm text-label-mono-sm shrink-0 ${BADGE_CLASSES[item.tone]}`}
              >
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

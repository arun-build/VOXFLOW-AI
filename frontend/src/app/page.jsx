import { AppShell } from "@/components/layout/AppShell";
import { GreetingHeader } from "@/components/dashboard/GreetingHeader";
import { QuickActionsRow } from "@/components/dashboard/QuickActionsRow";
import { KpiMetricsGrid } from "@/components/dashboard/KpiMetricsGrid";
import { AiRecommendationCard } from "@/components/dashboard/AiRecommendationCard";
import { LiveConcurrencyCard } from "@/components/dashboard/LiveConcurrencyCard";
import { ActiveCampaignsSlider } from "@/components/dashboard/ActiveCampaignsSlider";
import { LiveCallStream } from "@/components/dashboard/LiveCallStream";

export default function DashboardPage() {
  return (
    <AppShell screenTitle="Dashboard">
      <div className="flex flex-col w-full space-y-5">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <GreetingHeader />
          <QuickActionsRow />
        </div>

        <KpiMetricsGrid />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 flex flex-col space-y-5">
            <AiRecommendationCard />
            <LiveConcurrencyCard />
          </div>
          <div className="lg:col-span-5">
            <LiveCallStream />
          </div>
        </div>

        <ActiveCampaignsSlider />
      </div>
    </AppShell>
  );
}

import { AppShell } from "@/components/layout/AppShell";
import { CallHeaderBar } from "@/components/calls/CallHeaderBar";
import { ContactOverviewCard } from "@/components/calls/ContactOverviewCard";
import { WaveformAudioPlayer } from "@/components/calls/WaveformAudioPlayer";
import { AiIntelligenceCard } from "@/components/calls/AiIntelligenceCard";
import { TranscriptFeed } from "@/components/calls/TranscriptFeed";
import { AutonomousNextStepsCard } from "@/components/calls/AutonomousNextStepsCard";
import { CallActionTray } from "@/components/calls/CallActionTray";

export default function CallsPage() {
  return (
    <AppShell screenTitle="Call Intelligence">
      <div className="flex flex-col w-full space-y-5 pb-4">
        <CallHeaderBar />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <ContactOverviewCard />
            <WaveformAudioPlayer />
            <AiIntelligenceCard />
            <AutonomousNextStepsCard />
            <CallActionTray />
          </div>

          <div className="lg:col-span-7">
            <TranscriptFeed />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

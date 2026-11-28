import { AppShell } from "@/components/layout/AppShell";
import { AgentsWorkforceView } from "@/components/agents/AgentsWorkforceView";
export default function AgentsPage() {
    return (<AppShell screenTitle="AI Agents">
      <AgentsWorkforceView />
    </AppShell>);
}

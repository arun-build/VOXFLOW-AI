"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { QuickAuditionBanner } from "@/components/agents/QuickAuditionBanner";
import { AgentFilterBar } from "@/components/agents/AgentFilterBar";
import { AgentCard } from "@/components/agents/AgentCard";
import { ComplianceFooter } from "@/components/agents/ComplianceFooter";
import { TestCallModal } from "@/components/agents/TestCallModal";
import { INITIAL_AGENTS } from "@/data/agents";

/**
 * Interactive AI Voice Agents workforce view handling filtering, status toggles, and test call modal.
 */
export function AgentsWorkforceView() {
  const [agents, setAgents] = useState(INITIAL_AGENTS);
  const [activeFilter, setActiveFilter] = useState("all");
  const [modalAgent, setModalAgent] = useState(null);

  const filterCounts = useMemo(
    () => ({
      all: agents.length,
      active: agents.filter((a) => a.active).length,
      sales: agents.filter((a) => a.categories.includes("sales")).length,
      reminders: agents.filter((a) => a.categories.includes("reminders")).length,
      support: agents.filter((a) => a.categories.includes("support")).length,
    }),
    [agents],
  );

  const visibleAgents = useMemo(() => {
    if (activeFilter === "all") return agents;
    if (activeFilter === "active") return agents.filter((a) => a.active);
    return agents.filter((a) => a.categories.includes(activeFilter));
  }, [agents, activeFilter]);

  const handleToggleActive = (agentId) => {
    setAgents((prev) =>
      prev.map((agent) =>
        agent.id === agentId ? { ...agent, active: !agent.active } : agent,
      ),
    );
  };

  return (
    <div className="flex flex-col w-full space-y-5">
      <QuickAuditionBanner />

      {/* Section Title & Creation CTA Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
        <div>
          <h1 className="font-headline-lg-mobile sm:text-[30px] sm:leading-[38px] text-headline-lg-mobile text-on-surface tracking-tight leading-none font-semibold">
            AI Voice Agents
          </h1>
          <p className="font-body-sm sm:text-body-md text-body-sm text-on-surface-variant mt-1">
            {agents.length} Autonomous Telephony Units Active
          </p>
        </div>

        <button
          type="button"
          className="h-10 px-4 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-label-caps text-label-caps uppercase font-semibold flex items-center justify-center gap-1.5 shadow-[0_8px_24px_-6px_rgba(97,139,255,0.5)] hover:opacity-95 active:scale-95 transition-all flex-shrink-0 self-start sm:self-auto"
        >
          <Icon name="add" className="text-[18px]" />
          <span>Create Agent</span>
        </button>
      </div>

      <AgentFilterBar
        activeFilter={activeFilter}
        counts={filterCounts}
        onSelectFilter={setActiveFilter}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visibleAgents.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            onToggleActive={handleToggleActive}
            onOpenTestCall={setModalAgent}
          />
        ))}
      </div>

      <ComplianceFooter />

      <TestCallModal agent={modalAgent} onClose={() => setModalAgent(null)} />
    </div>
  );
}

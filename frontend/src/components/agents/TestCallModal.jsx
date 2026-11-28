"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { IndiaFlag } from "@/components/ui/IndiaFlag";

const DIALECT_OPTIONS = ["Hinglish", "Hindi", "English"];

/**
 * Responsive bottom-sheet (mobile) / centered dialog (desktop) for placing an instant 30s sandbox call.
 */
export function TestCallModal({ agent, onClose }) {
  const [phoneInput, setPhoneInput] = useState("");
  const [selectedDialect, setSelectedDialect] = useState("Hinglish");
  const [dialPhase, setDialPhase] = useState("idle");

  useEffect(() => {
    if (!agent) return;
    setPhoneInput(agent.samplePhone.replace("+91 ", ""));
    setSelectedDialect("Hinglish");
    setDialPhase("idle");
  }, [agent]);

  useEffect(() => {
    if (dialPhase !== "connecting") return;
    const timer = setTimeout(() => setDialPhase("in-progress"), 1400);
    return () => clearTimeout(timer);
  }, [dialPhase]);

  if (!agent) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="test-call-modal-title"
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl lux-card-elevated bg-surface-container-high p-space-lg space-y-space-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-secondary-container/20 border border-secondary/25 flex items-center justify-center text-secondary">
              <Icon name="phone_in_talk" className="text-[20px]" />
            </div>
            <div>
              <h3
                id="test-call-modal-title"
                className="font-headline-sm text-headline-sm text-on-surface"
              >
                Test Dial: {agent.name}
              </h3>
              <span className="font-label-caps text-label-caps text-secondary uppercase">
                VOXORA Real-Time Sandbox
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close test call modal"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-surface-container-highest border border-white/[0.08] text-on-surface flex items-center justify-center hover:bg-surface-bright transition-colors"
          >
            <Icon name="close" className="text-[18px]" />
          </button>
        </div>

        {/* India E.164 Phone Input */}
        <div className="space-y-1.5">
          <label
            htmlFor="test-phone-input"
            className="font-label-caps text-label-caps text-on-surface-variant uppercase"
          >
            Target Mobile (India)
          </label>
          <div className="h-11 flex items-center rounded-xl lux-inset px-3 gap-2">
            <IndiaFlag />
            <span className="font-label-mono-sm text-label-mono-sm text-on-surface-variant">
              +91
            </span>
            <div className="w-px h-4 bg-outline-variant" />
            <input
              id="test-phone-input"
              type="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="Enter 10 digit number"
              className="bg-transparent text-on-surface font-label-mono-sm text-[14px] focus:outline-none w-full tracking-wider"
            />
          </div>
          <p className="font-body-sm text-[11px] text-on-surface-variant">
            The agent will dial immediately via carrier-grade VoIP bypass.
          </p>
        </div>

        {/* Dialect Selector */}
        <div className="space-y-1.5">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
            Trial Dialect &amp; Accent
          </span>
          <div className="grid grid-cols-3 gap-2">
            {DIALECT_OPTIONS.map((dialect) => {
              const isSelected = selectedDialect === dialect;
              return (
                <button
                  key={dialect}
                  type="button"
                  onClick={() => setSelectedDialect(dialect)}
                  className={`h-9 rounded-lg font-label-caps text-label-caps uppercase transition-colors border ${
                    isSelected
                      ? "bg-primary-container text-on-primary-container border-primary/40"
                      : "bg-surface-container-highest border-white/[0.06] text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {dialect}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          disabled={dialPhase !== "idle"}
          onClick={() => setDialPhase("connecting")}
          className={`w-full h-12 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline-sm text-body-lg font-semibold flex items-center justify-center gap-2 shadow-[0_10px_24px_-4px_rgba(97,139,255,0.5)] transition-all ${
            dialPhase !== "idle" ? "opacity-60" : "hover:opacity-95 active:scale-98"
          }`}
        >
          <Icon name="ring_volume" className="text-[20px]" />
          <span>Initiate 30s Sandbox Call</span>
        </button>

        {dialPhase !== "idle" && (
          <div className="text-center py-1">
            <span
              className={`font-label-mono-sm text-label-mono-sm text-secondary ${
                dialPhase === "connecting" ? "animate-pulse" : ""
              }`}
            >
              {dialPhase === "connecting"
                ? "Connecting to Telecom Gateway... Ringing target handset"
                : "Call In Progress • Carrier Latency 142ms"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

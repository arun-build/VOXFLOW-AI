"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { CALL_DETAILS, WAVEFORM_BARS } from "@/data/calls";

const PLAYBACK_SPEEDS = ["1.0x", "1.25x", "1.5x", "2.0x"];

/**
 * Interactive stereo waveform player with play/pause toggle and speed cycling.
 */
export function WaveformAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedIndex, setSpeedIndex] = useState(0);

  const cyclePlaybackSpeed = () => {
    setSpeedIndex((prev) => (prev + 1) % PLAYBACK_SPEEDS.length);
  };

  return (
    <div className="rounded-2xl lux-card-elevated p-4 sm:p-5 flex flex-col space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
            Stereo Telemetry Stream
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
            <span className="w-2 h-2 rounded-full bg-primary-container inline-block" />
            AI
          </span>
          <span className="flex items-center gap-1 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
            <span className="w-2 h-2 rounded-full bg-secondary-container inline-block" />
            Customer
          </span>
        </div>
      </div>

      {/* Dual-Color Waveform Visualizer */}
      <div className="relative w-full h-16 lux-inset rounded-xl p-2 flex items-center overflow-hidden cursor-pointer">
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 340 50"
        >
          {WAVEFORM_BARS.map((bar) => (
            <rect
              key={bar.x}
              fill={bar.speaker === "ai" ? "#618bff" : "#02cdad"}
              height={bar.height}
              opacity={bar.opacity}
              rx="1.5"
              width="3"
              x={bar.x}
              y={bar.y}
            />
          ))}

          {/* Playhead Scrub Line at 01:24 */}
          <line
            stroke="#ffffff"
            strokeLinecap="round"
            strokeWidth="2"
            x1="145"
            x2="145"
            y1="2"
            y2="48"
          />
          <polygon fill="#ffffff" points="142,2 148,2 145,7" />
        </svg>
      </div>

      {/* Transport Controls */}
      <div className="flex items-center justify-between pt-0.5">
        <span className="font-label-mono-sm text-label-mono-sm text-on-surface">
          {CALL_DETAILS.currentTimestamp} / {CALL_DETAILS.totalDuration}
        </span>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={cyclePlaybackSpeed}
            className="px-2.5 py-1 rounded-lg bg-surface-container-high border border-white/[0.08] hover:bg-surface-bright text-on-surface font-label-mono-sm text-label-mono-sm transition-colors"
          >
            {PLAYBACK_SPEEDS[speedIndex]}
          </button>

          <button
            type="button"
            aria-label={isPlaying ? "Pause audio" : "Play audio"}
            onClick={() => setIsPlaying((prev) => !prev)}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-container text-on-primary flex items-center justify-center shadow-[0_0_20px_rgba(97,139,255,0.45)] hover:scale-105 active:scale-95 transition-transform"
          >
            <Icon
              name={isPlaying ? "pause" : "play_arrow"}
              className="text-[24px]"
              filled
            />
          </button>

          <button
            type="button"
            aria-label="Download HQ WAV"
            title="Download HQ WAV"
            className="w-9 h-9 rounded-lg bg-surface-container-high border border-white/[0.08] hover:bg-surface-bright text-on-surface-variant flex items-center justify-center transition-colors"
          >
            <Icon name="download" className="text-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}

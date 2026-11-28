"use client";

import { Icon } from "@/components/ui/Icon";
import { BRAND_ASSETS } from "@/data/navigation";

/**
 * Fixed/sticky top application bar with responsive luxury glass styling.
 */
export function TopHeader({ screenTitle }) {
  return (
    <header className="fixed top-0 left-0 right-0 lg:left-64 z-50 pt-safe bg-surface/75 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-space-sm">
        {/* Mobile/Tablet Brand + Workspace Selector */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1 lg:hidden">
          <img
            alt="VOXORA Logo"
            className="h-8 w-auto object-contain flex-shrink-0"
            src={BRAND_ASSETS.logoUrl}
          />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight leading-none">
                VOXORA
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-secondary-container/20 text-secondary font-label-caps text-[10px] uppercase border border-secondary/30">
                AI
              </span>
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <button
                type="button"
                className="flex items-center gap-1 text-on-surface-variant hover:text-on-surface text-left min-w-0 group"
              >
                <span className="font-label-mono-sm text-label-mono-sm truncate max-w-[140px]">
                  {BRAND_ASSETS.workspaceName}
                </span>
                <Icon
                  name="expand_more"
                  className="text-[14px] text-outline group-hover:text-on-surface transition-transform"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Breadcrumb & Status Pill */}
        <div className="hidden lg:flex items-center gap-3 min-w-0">
          <span className="font-label-caps text-[11px] text-outline uppercase tracking-[0.14em]">
            Workspace
          </span>
          <span className="text-outline-variant">/</span>
          <span className="font-headline-sm text-[15px] text-on-surface font-semibold truncate">
            {screenTitle || "Dashboard"}
          </span>
          <span className="ml-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/15 border border-secondary/25 text-secondary font-label-mono-sm text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            All Systems Nominal
          </span>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-container-low/90 border border-white/[0.07] text-on-surface-variant">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span className="font-label-mono-sm text-[11px] text-on-surface">
              IST • Live
            </span>
          </div>

          <button
            type="button"
            aria-label="Notifications"
            className="w-10 h-10 relative flex items-center justify-center rounded-xl bg-surface-container-low/90 border border-white/[0.07] hover:bg-surface-container hover:border-primary/25 text-on-surface-variant hover:text-on-surface transition-all"
          >
            <Icon name="notifications" className="text-[20px]" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary ring-2 ring-surface animate-pulse" />
          </button>

          <div className="flex items-center gap-2.5 pl-1">
            <img
              alt="Profile"
              className="w-9 h-9 rounded-full object-cover ring-1 ring-white/15 hover:ring-primary transition-all"
              src={BRAND_ASSETS.profileUrl}
            />
            <div className="hidden md:flex flex-col leading-tight">
              <span className="font-body-sm text-[12px] text-on-surface font-semibold">
                Rajesh M.
              </span>
              <span className="font-label-mono-sm text-[10px] text-on-surface-variant">
                Admin
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

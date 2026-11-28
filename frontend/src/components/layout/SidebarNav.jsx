"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { BOTTOM_NAV_ITEMS, BRAND_ASSETS } from "@/data/navigation";

/**
 * Fixed desktop navigation sidebar with workspace telemetry and luxury glass finish.
 */
export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Desktop navigation"
      className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 z-40 bg-surface-container-lowest/85 backdrop-blur-2xl border-r border-white/[0.07] px-4 py-5 justify-between"
    >
      <div className="space-y-7">
        {/* Brand Mark */}
        <Link href="/" className="flex items-center gap-3 px-2 group">
          <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <img
              alt="VOXORA Logo"
              className="h-6 w-auto object-contain"
              src={BRAND_ASSETS.logoUrl}
            />
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight leading-none">
                VOXORA
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-secondary-container/20 text-secondary font-label-caps text-[10px] uppercase border border-secondary/30">
                AI
              </span>
            </div>
            <span className="font-label-mono-sm text-[11px] text-on-surface-variant truncate mt-1">
              {BRAND_ASSETS.workspaceName}
            </span>
          </div>
        </Link>

        {/* Primary Links */}
        <div className="space-y-1.5">
          <p className="px-3 font-label-caps text-[10px] text-outline uppercase tracking-[0.14em] mb-2">
            Voice Operations
          </p>
          {BOTTOM_NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-body-md font-medium transition-all duration-200 group ${
                  isActive
                    ? "bg-gradient-to-r from-primary/15 via-primary/10 to-transparent text-primary border border-primary/25 shadow-[0_8px_24px_-8px_rgba(97,139,255,0.45)]"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-white/[0.04] border border-transparent"
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full bg-primary shadow-[0_0_10px_rgba(180,197,255,0.9)]" />
                )}
                <Icon
                  name={item.icon}
                  className={`text-[20px] transition-transform duration-200 group-hover:scale-105 ${
                    isActive ? "text-primary" : "text-outline group-hover:text-on-surface"
                  }`}
                />
                <span>{item.label === "Dash" ? "Dashboard" : item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Carrier SLA Status Card */}
      <div className="rounded-xl p-3.5 lux-card space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider">
            India SIP Trunk
          </span>
          <span className="inline-flex items-center gap-1.5 font-label-mono-sm text-[10px] text-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            99.98% SLA
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="font-headline-sm text-[16px] text-on-surface font-semibold">
            42 / 50 Lines
          </span>
          <span className="font-label-mono-sm text-[10px] text-primary">
            +91 E.164
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-secondary to-primary"
            style={{ width: "84%" }}
          />
        </div>
      </div>
    </aside>
  );
}

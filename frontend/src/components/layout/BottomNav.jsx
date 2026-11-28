"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { BOTTOM_NAV_ITEMS } from "@/data/navigation";

const ACTIVE_LINK_CLASSES =
  "text-primary font-headline-sm relative bg-primary/10 border border-primary/20 after:content-[''] after:absolute after:bottom-1 after:w-1 after:h-1 after:rounded-full after:bg-primary";
const INACTIVE_LINK_CLASSES =
  "text-on-surface-variant hover:text-on-surface border border-transparent";

/**
 * Fixed mobile/tablet bottom navigation bar (hidden on desktop where SidebarNav is active).
 */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe bg-surface/85 backdrop-blur-2xl border-t border-white/[0.07] shadow-[0_-12px_36px_rgba(0,0,0,0.65)]"
    >
      <div className="max-w-xl mx-auto flex items-center justify-around h-16 px-2">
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
              className={`flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-all group ${
                isActive ? ACTIVE_LINK_CLASSES : INACTIVE_LINK_CLASSES
              }`}
            >
              <Icon
                name={item.icon}
                className="text-[21px] group-hover:scale-110 transition-transform"
              />
              <span className="font-label-caps text-[10px] mt-0.5 tracking-tight">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

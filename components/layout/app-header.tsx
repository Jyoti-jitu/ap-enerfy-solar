"use client";

import React, { useState } from "react";
import { Menu, HelpCircle, PanelLeftOpen, PanelLeftClose } from "lucide-react";
import { Breadcrumbs } from "./breadcrumbs";
import { GlobalSearch } from "./global-search";
import { BranchSelector } from "./branch-selector";
import { FinancialYearSelector } from "./financial-year-selector";
import { NotificationMenu } from "./notification-menu";
import { UserMenu } from "./user-menu";
import { HelpModal } from "./help-modal";

export function AppHeader({
  onOpenMobileMenu,
  isMobileOpen = false,
  isCollapsed,
  onToggleCollapse,
}: {
  onOpenMobileMenu: () => void;
  isMobileOpen?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}) {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-14 sm:h-16 w-full bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between gap-1.5 sm:gap-3 shadow-xs">
      {/* Left Section: Mobile Trigger, Desktop Collapse, Breadcrumbs */}
      <div className="flex items-center gap-2 min-w-0">
        {/* Mobile Hamburger Drawer Trigger */}
        <button
          type="button"
          id="mobile-navigation-trigger"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
          aria-expanded={isMobileOpen}
          aria-controls={isMobileOpen ? "mobile-navigation" : undefined}
          className="grid size-11 shrink-0 place-items-center xl:hidden rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Desktop Collapse Toggle Shortcut */}
        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label="Toggle sidebar width"
            className="hidden xl:flex p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors focus:outline-none"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="w-4 h-4 text-emerald-700" />
            ) : (
              <PanelLeftClose className="w-4 h-4 text-slate-500" />
            )}
          </button>
        )}

        {/* Dynamic Breadcrumb Trail */}
        <Breadcrumbs />
      </div>

      {/* Center Section: Global Command Search */}
      <div className="min-w-0 sm:flex-1 sm:max-w-sm lg:max-w-md ml-auto sm:mx-1">
        <GlobalSearch />
      </div>

      {/* Right Section: Branch, FY, Notifications, Help, User */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <BranchSelector />
        <FinancialYearSelector />
        <NotificationMenu />

        {/* Help Shortcut Button */}
        <button
          type="button"
          onClick={() => setShowHelp(true)}
          title="Help & Quick Guide"
          aria-label="Help and documentation"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors hidden md:flex items-center justify-center focus:outline-none"
        >
          <HelpCircle className="w-5 h-5 text-slate-500 hover:text-emerald-700" />
        </button>

        {/* User Account Dropdown */}
        <UserMenu />
      </div>

      <HelpModal open={showHelp} onOpenChange={setShowHelp} />
    </header>
  );
}

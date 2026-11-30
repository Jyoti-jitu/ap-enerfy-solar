"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { SidebarBrand } from "./sidebar-brand";
import { SidebarNavigation } from "./sidebar-navigation";
import { SidebarFooter } from "./sidebar-footer";
import { X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";

export function MobileSidebar({
  isOpen,
  onClose,
  onOpenHelp,
}: {
  isOpen: boolean;
  onClose: () => void;
  onOpenHelp?: () => void;
}) {
  const pathname = usePathname();

  // Close mobile sidebar automatically on route changes
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  // Release the modal when the desktop sidebar takes over after a resize.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [onClose]);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm motion-safe:animate-in motion-safe:fade-in xl:hidden" />
        <Dialog.Content
          id="mobile-navigation"
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            document.getElementById("mobile-navigation-trigger")?.focus();
          }}
          className="fixed inset-y-0 left-0 z-50 flex w-[280px] max-w-[calc(100%-2rem)] flex-col border-r border-[#1C443C] bg-[#102A2A] shadow-2xl motion-safe:animate-in motion-safe:slide-in-from-left xl:hidden"
        >
          <Dialog.Title className="sr-only">Main navigation</Dialog.Title>
          {/* Header with Close Button */}
          <div className="relative shrink-0 pr-12">
            <SidebarBrand isCollapsed={false} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="absolute top-3 right-2 grid size-10 place-items-center rounded-lg text-emerald-300/80 hover:text-white hover:bg-[#163B35] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Navigation */}
          <SidebarNavigation isCollapsed={false} onItemClick={onClose} />

          {/* Footer */}
          <SidebarFooter isCollapsed={false} onOpenHelp={onOpenHelp} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

"use client";

import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EditorNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function EditorNavbar({
  isSidebarOpen,
  onToggleSidebar,
}: EditorNavbarProps) {
  const ToggleIcon = isSidebarOpen ? PanelLeftCloseIcon : PanelLeftOpenIcon;

  return (
    <header className="h-14 shrink-0 bg-surface border-b border-surface-border">
      <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center px-3">
        <div className="flex items-center justify-start">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onToggleSidebar}
            aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
            aria-pressed={isSidebarOpen}
          >
            <ToggleIcon className="size-5" />
          </Button>
        </div>
        <div className="flex items-center justify-center" />
        <div className="flex items-center justify-end" />
      </div>
    </header>
  );
}

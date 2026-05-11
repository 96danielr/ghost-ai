"use client";

import { FolderOpenIcon, PlusIcon, Users2Icon, XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      aria-label="Projects"
      aria-hidden={!isOpen}
      className={cn(
        "fixed left-3 top-[4.25rem] bottom-3 z-40 flex w-80 flex-col",
        "rounded-2xl border border-surface-border bg-surface/95 backdrop-blur-md shadow-xl",
        "transition-transform duration-200 ease-out motion-reduce:transition-none",
        isOpen
          ? "translate-x-0"
          : "-translate-x-[calc(100%+1rem)] pointer-events-none"
      )}
    >
      <header className="flex items-center justify-between gap-2 px-4 py-3 border-b border-surface-border">
        <h2 className="text-sm font-semibold text-copy-primary">Projects</h2>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="Close projects sidebar"
        >
          <XIcon className="size-4" />
        </Button>
      </header>

      <Tabs
        defaultValue="mine"
        className="flex min-h-0 flex-1 flex-col gap-3 px-3 pt-3"
      >
        <TabsList className="w-full">
          <TabsTrigger value="mine">My Projects</TabsTrigger>
          <TabsTrigger value="shared">Shared</TabsTrigger>
        </TabsList>

        <TabsContent
          value="mine"
          className="flex min-h-0 flex-1 items-center justify-center"
        >
          <EmptyState
            icon={<FolderOpenIcon className="size-8" aria-hidden="true" />}
            title="No projects yet"
            description="Create your first project to get started."
          />
        </TabsContent>

        <TabsContent
          value="shared"
          className="flex min-h-0 flex-1 items-center justify-center"
        >
          <EmptyState
            icon={<Users2Icon className="size-8" aria-hidden="true" />}
            title="No shared projects"
            description="Projects shared with you will appear here."
          />
        </TabsContent>
      </Tabs>

      <div className="p-3 border-t border-surface-border">
        <Button type="button" className="w-full">
          <PlusIcon className="size-4" />
          New Project
        </Button>
      </div>
    </aside>
  );
}

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 text-center">
      <span className="text-copy-faint" aria-hidden="true">
        {icon}
      </span>
      <p className="text-sm font-medium text-copy-secondary">{title}</p>
      <p className="text-xs text-copy-muted">{description}</p>
    </div>
  );
}

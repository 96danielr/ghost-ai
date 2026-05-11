"use client";

import { useCallback, useState } from "react";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = useCallback(
    () => setIsSidebarOpen((open) => !open),
    []
  );
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);

  return (
    <div className="flex flex-1 flex-col">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={toggleSidebar}
      />
      <main className="relative flex-1">{children}</main>
      <ProjectSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
    </div>
  );
}

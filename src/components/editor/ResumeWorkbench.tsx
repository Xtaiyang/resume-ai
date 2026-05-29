'use client';

import React from 'react';
import { usePanelRef } from 'react-resizable-panels';
import { EditorHeader } from '@/components/editor/EditorHeader';
import { LeftSidebar } from '@/components/editor/LeftSidebar';
import { RightSidebar } from '@/components/editor/RightSidebar';
import { PreviewCanvas } from '@/components/editor/PreviewCanvas';
import { useResumeStore } from '@/store/useResumeStore';
import { useBuilderSidebarStore } from '@/store/useBuilderSidebar';
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from '@/components/ui/resizable';

export function ResumeWorkbench() {
  const { activeResume } = useResumeStore();
  const setLeftSidebar = useBuilderSidebarStore((state) => state.setLeftSidebar);
  const setRightSidebar = useBuilderSidebarStore((state) => state.setRightSidebar);

  const leftSidebarRef = usePanelRef();
  const rightSidebarRef = usePanelRef();

  // 同步 panel ref 到 store
  React.useEffect(() => {
    if (leftSidebarRef.current) {
      setLeftSidebar(leftSidebarRef.current);
    }
  }, [leftSidebarRef, setLeftSidebar]);

  React.useEffect(() => {
    if (rightSidebarRef.current) {
      setRightSidebar(rightSidebarRef.current);
    }
  }, [rightSidebarRef, setRightSidebar]);

  if (!activeResume) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-muted-foreground">请先选择一个简历</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <EditorHeader />

      <div className="flex-1 relative pt-14">
        <ResizablePanelGroup orientation="horizontal" className="h-full">
          {/* Left Sidebar */}
          <ResizablePanel
            id="left"
            panelRef={leftSidebarRef}
            collapsible
            defaultSize="28%"
            minSize="0%"
            collapsedSize="0%"
            maxSize="50%"
            className="h-full"
          >
            <div className="h-full bg-background border-r border-border overflow-y-auto">
              <LeftSidebar />
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle className="z-50" />

          {/* Center Preview */}
          <ResizablePanel id="artboard" defaultSize="36%" minSize="30%" className="h-full">
            <div className="relative h-full overflow-hidden bg-muted/30">
              <PreviewCanvas />
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle className="z-50" />

          {/* Right Sidebar */}
          <ResizablePanel
            id="right"
            panelRef={rightSidebarRef}
            collapsible
            defaultSize="32%"
            minSize="0%"
            collapsedSize="0%"
            maxSize="50%"
            className="h-full"
          >
            <div className="h-full bg-background border-l border-border overflow-y-auto">
              <RightSidebar />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}

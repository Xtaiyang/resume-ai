'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { House, Sidebar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { useBuilderSidebar } from '@/store/useBuilderSidebar';

export function EditorHeader() {
  const router = useRouter();
  const { toggleSidebar } = useBuilderSidebar();
  const { activeResume, updateResumeTitle } = useResumeStore();

  const [localTitle, setLocalTitle] = useState(activeResume?.title || '');

  const handleBlur = () => {
    if (!localTitle.trim()) {
      setLocalTitle('我的简历');
      updateResumeTitle('我的简历');
    } else if (localTitle !== activeResume?.title) {
      updateResumeTitle(localTitle);
    }
  };

  return (
    <div className="absolute inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b bg-popover px-3">
      {/* Left: toggle left sidebar */}
      <Button size="icon" variant="ghost" onClick={() => toggleSidebar('left')}>
        <Sidebar className="h-5 w-5" />
        <span className="sr-only">切换左侧面板</span>
      </Button>

      {/* Center: breadcrumb + title */}
      <div className="flex items-center gap-x-1">
        <Button
          size="icon"
          variant="ghost"
          aria-label="返回首页"
          onClick={() => router.push('/')}
        >
          <House className="h-5 w-5" />
        </Button>
        <span className="me-2 text-muted-foreground">/</span>

        <Input
          value={localTitle}
          onChange={(e) => setLocalTitle(e.target.value)}
          onBlur={handleBlur}
          className={cn(
            'w-48 text-sm h-8 bg-transparent border-transparent',
            'hover:bg-muted/50 focus:bg-background transition-colors',
            'px-2 py-1 shadow-none',
            'focus-visible:ring-1 focus-visible:ring-ring focus-visible:border-border',
            'font-medium truncate'
          )}
        />
      </div>

      {/* Right: toggle right sidebar */}
      <Button size="icon" variant="ghost" onClick={() => toggleSidebar('right')}>
        <Sidebar className="h-5 w-5 -scale-x-100" />
        <span className="sr-only">切换右侧面板</span>
      </Button>
    </div>
  );
}
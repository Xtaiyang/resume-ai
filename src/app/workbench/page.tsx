'use client';

import { useEffect } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { useRouter } from 'next/navigation';
import { ResumeWorkbench } from '@/components/editor/ResumeWorkbench';

export default function WorkbenchPage() {
  const router = useRouter();
  const { activeResume, createResume } = useResumeStore();

  useEffect(() => {
    // 如果没有活动简历，创建一个新的
    if (!activeResume) {
      const newResumeId = createResume('modern');
      router.replace(`/workbench?id=${newResumeId}`);
    }
  }, [activeResume, createResume, router]);

  if (!activeResume) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-pulse text-muted-foreground">加载中...</div>
      </div>
    );
  }

  return (
    <div className="h-screen">
      <ResumeWorkbench />
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/appStore';
import { useApi } from '@/hooks/useApi';
import { LoadingView } from '@/components/dashboard/loading';
import { ErrorView } from '@/components/dashboard/error';
import { NoPermissionView } from '@/components/dashboard/no-permission';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { ResumeListView } from '@/components/dashboard/ResumeListView';
import { TemplateListView } from '@/components/dashboard/TemplateListView';
import { CreateResumeModal } from '@/components/dashboard/CreateResumeModal';
import { Button } from '@/components/ui/button';
import { PanelLeftClose, PanelLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const { isLoading, error, userInfo } = useAppStore();
  const { reload } = useApi();

  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [currentPage, setCurrentPage] = useState<'list' | 'templates'>('list');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  if (isLoading) {
    return <LoadingView />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={reload} />;
  }

  if (!userInfo) {
    return <NoPermissionView />;
  }

  return (
    <div className="h-screen flex bg-background">
      {/* 左侧导航栏 */}
      <div
        className={cn(
          'transition-all duration-200 overflow-hidden',
          sidebarVisible ? 'w-[288px]' : 'w-0'
        )}
      >
        <DashboardSidebar
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* 右侧内容区 */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* 顶部栏 */}
        <div className="h-14 flex items-center px-4 shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarVisible(!sidebarVisible)}
          >
            {sidebarVisible ? (
              <PanelLeftClose className="w-4 h-4" />
            ) : (
              <PanelLeft className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* 内容 */}
        <main className="flex-1 p-6 overflow-y-auto">
          {currentPage === 'templates' ? (
            <TemplateListView onBack={() => setCurrentPage('list')} />
          ) : (
            <ResumeListView onCreateResume={() => setIsCreateModalOpen(true)} />
          )}
        </main>
      </div>

      {/* 创建简历弹窗 */}
      <CreateResumeModal
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
      />
    </div>
  );
}

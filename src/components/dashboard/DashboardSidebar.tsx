'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/appStore';
import { cn } from '@/lib/utils';
import {
  User,
  FileText,
  Sparkles,
  LogOut,
  Settings,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface DashboardSidebarProps {
  currentPage: 'list' | 'templates';
  onPageChange: (page: 'list' | 'templates') => void;
}

export function DashboardSidebar({
  currentPage,
  onPageChange,
}: DashboardSidebarProps) {
  const router = useRouter();
  const { userInfo } = useAppStore();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // 点击外部区域关闭菜单
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (showUserMenu && menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserMenu]);

  const handleLogout = () => {
    sessionStorage.removeItem('resume_agent_token');
    window.location.href = '/';
  };

  return (
    <aside className="flex flex-col h-screen w-64 border-r bg-card">
      {/* Logo 区域 + 文字 */}
      <div className="h-16 border-b flex items-center gap-3 px-5">
        <img src="/logo.png" alt="简历助手" className="h-10 w-auto shrink-0" />
        <span className="text-lg font-semibold text-foreground">简历助手</span>
      </div>

      {/* 导航菜单 */}
      <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
        <button
          onClick={() => onPageChange('list')}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-5 rounded-lg text-base transition-colors',
            currentPage === 'list' ? 'bg-blue-50 text-blue-600' : 'hover:bg-muted'
          )}
        >
          <FileText className="w-4 h-4 shrink-0" />
          <span>我的简历</span>
        </button>
        <button
          onClick={() => onPageChange('templates')}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-5 rounded-lg text-base transition-colors',
            currentPage === 'templates' ? 'bg-blue-50 text-blue-600' : 'hover:bg-muted'
          )}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>简历模板</span>
        </button>
      </nav>

      {/* 用户信息（底部，点击展开菜单） */}
      <div className="p-3 border-t relative">
        <button
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shrink-0">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0 flex-1 text-left">
            <p className="text-sm font-medium truncate">{userInfo?.name}</p>
            <p className="text-xs text-muted-foreground truncate">
              {userInfo?.xueli} | {userInfo?.major}
            </p>
          </div>
          <ChevronRight
            className={cn(
              'w-4 h-4 text-muted-foreground transition-transform',
              showUserMenu && 'rotate-90'
            )}
          />
        </button>

        {/* 下拉菜单 */}
        {showUserMenu && (
          <div ref={menuRef} className="absolute bottom-full left-0 right-0 mb-1 mx-2 bg-background border rounded-lg shadow-lg overflow-hidden">
            <button
              onClick={() => {
                router.push('/settings');
                setShowUserMenu(false);
              }}
              className="w-full px-4 py-3 text-sm text-left hover:bg-muted flex items-center gap-3"
            >
              <Settings className="w-4 h-4" />
              用户设置
            </button>
            <button
              onClick={() => {
                setShowUserMenu(false);
                setShowLogoutDialog(true);
              }}
              className="w-full px-4 py-3 text-sm text-left hover:bg-muted flex items-center gap-3 text-red-500"
            >
              <LogOut className="w-4 h-4" />
              退出登录
            </button>
          </div>
        )}
      </div>

      {/* 退出登录确认弹窗 */}
      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent className="sm:max-w-[480px] p-4">
          <div className="flex items-center gap-2.5 mb-2">
            <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />
            <DialogTitle className="text-sm font-medium">
              确认退出登录？
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs text-muted-foreground mb-4 pl-7 leading-relaxed">
            退出登录不会丢失任何数据，你仍可以登录此账号。
          </DialogDescription>
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 px-3 text-xs"
              onClick={() => setShowLogoutDialog(false)}
            >
              取消
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="h-8 px-3 text-xs"
              onClick={handleLogout}
            >
              退出登录
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </aside>
  );
}

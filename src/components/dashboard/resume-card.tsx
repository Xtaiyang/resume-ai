'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  FileText,
  Copy,
  Trash2,
  Edit,
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface ResumeCardProps {
  resume: {
    id: string;
    title: string;
    templateId: string;
    createdAt?: string;
    updatedAt?: string;
  };
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

export function ResumeCard({ resume, onEdit, onDuplicate, onDelete }: ResumeCardProps) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const templateName = {
    modern: '现代风格',
    classic: '经典风格',
    creative: '创意风格',
    minimal: '极简风格',
  }[resume.templateId] || '默认风格';

  const formatDateTime = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleDelete = () => {
    onDelete();
    setIsDeleteOpen(false);
  };

  return (
    <Card className="overflow-hidden flex flex-col h-full">
      {/* 简历预览区 */}
      <div className="flex-1 min-h-0 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
        <FileText className="w-16 h-16 text-muted-foreground/30" />
      </div>

      {/* 底部信息区 */}
      <div className="bg-background border-t px-3 pt-2 pb-1 flex-shrink-0">
        <div className="mb-1">
          <h3 className="font-medium truncate text-foreground text-sm">{resume.title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {templateName} · {formatDateTime(resume.updatedAt) || formatDateTime(resume.createdAt)}
          </p>
        </div>

        {/* 三个主按钮 */}
        <div className="flex items-center gap-1 -mb-1">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 h-7 text-xs px-1"
            onClick={onEdit}
          >
            <Edit className="w-3 h-3 mr-0.5" />
            编辑
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex-1 h-7 text-xs px-1"
            onClick={onDuplicate}
          >
            <Copy className="w-3 h-3 mr-0.5" />
            复制
          </Button>
          <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex-1 h-7 text-xs px-1 text-red-500 hover:text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-3 h-3 mr-0.5" />
                删除
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>确认删除简历?</AlertDialogTitle>
                <AlertDialogDescription>
                  此操作无法撤销。这将永久删除此简历，并从设备中移除数据。
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>取消</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-red-500 hover:bg-red-600"
                >
                  确认
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </Card>
  );
}

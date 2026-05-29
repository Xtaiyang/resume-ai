'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { DEFAULT_TEMPLATES, getTemplateById } from '@/config/registry';
import { useResumeStore } from '@/store/useResumeStore';
import { FilePlus, X, ChevronLeft, Check } from 'lucide-react';
import { TemplatePreview } from '@/components/templates/TemplatePreview';
import type { ResumeTemplate } from '@/types/template';

interface CreateResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type TemplateOption = ResumeTemplate & { isBlank?: boolean };

const BLANK_TEMPLATE: TemplateOption = {
  id: 'blank',
  name: '空白模板',
  description: '从一张白纸开始，自由创建你的简历',
  thumbnail: '',
  layout: 'blank',
  colorScheme: {
    primary: '#3b82f6',
    secondary: '#64748b',
    background: '#ffffff',
    text: '#1e293b',
  },
  spacing: {
    sectionGap: 24,
    itemGap: 12,
    contentPadding: 32,
  },
  basic: {
    layout: 'left',
  },
  isBlank: true,
};

export function CreateResumeModal({ open, onOpenChange }: CreateResumeModalProps) {
  const router = useRouter();
  const { createResume } = useResumeStore();
  const [previewTarget, setPreviewTarget] = useState<TemplateOption | null>(null);

  const handleCreate = (template: TemplateOption) => {
    const newId = createResume(template.isBlank ? 'modern' : template.id);
    onOpenChange(false);
    router.push(`/workbench?id=${newId}`);
  };

  const handlePreview = (template: TemplateOption, e: React.MouseEvent) => {
    e.stopPropagation();
    setPreviewTarget(template);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="!max-w-[1100px] w-[95vw] h-[85vh] p-0 overflow-hidden bg-white dark:bg-gray-950 border-0 shadow-2xl rounded-2xl flex flex-col">
        <DialogTitle className="sr-only">创建新简历</DialogTitle>
        <DialogDescription className="sr-only">选择空白模板或预设模板创建新简历</DialogDescription>

        <div className="relative w-full h-full min-h-0 flex flex-col">
          {/* 头部 */}
          <div className="flex-none px-6 py-5 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                创建新简历
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                选择一种方式开始创建你的简历
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="flex-1 min-h-0 relative w-full">
            <ScrollArea className="h-full w-full">
              <div className="px-6 py-8 space-y-10">
                {/* 空白模板区域 */}
                <section>
                  <div className="flex items-center mb-5">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      从空白开始
                    </h3>
                    <div className="h-px bg-gray-200 dark:bg-gray-800 flex-1 ml-4" />
                  </div>
                  <motion.div
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleCreate(BLANK_TEMPLATE)}
                    className="group cursor-pointer rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-800 hover:border-blue-400 dark:hover:border-blue-500 bg-gray-50/50 dark:bg-gray-900/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition-all duration-300 p-6 flex flex-col sm:flex-row items-center gap-5"
                  >
                    <div className="h-20 w-20 sm:h-24 sm:w-24 flex-shrink-0 rounded-xl bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center border border-gray-100 dark:border-gray-700 group-hover:shadow-md transition-shadow">
                      <FilePlus className="w-10 h-10 text-gray-400 group-hover:text-blue-500 transition-colors" />
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        空白模板
                      </h4>
                      <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md">
                        从一张白纸开始，自由设计和编辑你的简历内容，适合有明确想法的用户
                      </p>
                    </div>

                    <div className="hidden sm:flex items-center text-blue-600 font-medium text-sm">
                      立即创建
                      <ChevronLeft className="w-4 h-4 ml-1 rotate-180" />
                    </div>
                  </motion.div>
                </section>

                {/* 预设模板区域 */}
                <section>
                  <div className="flex items-center mb-5">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      从模板开始
                    </h3>
                    <div className="h-px bg-gray-200 dark:bg-gray-800 flex-1 ml-4" />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {DEFAULT_TEMPLATES.map((template) => (
                      <motion.div
                        key={template.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="group cursor-pointer flex flex-col"
                      >
                        {/* 模板缩略图 */}
                        <div
                          className="aspect-[210/297] rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-lg hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-300 bg-white dark:bg-gray-900 relative"
                        >
                          <div className="absolute inset-0 bg-muted/30">
                            <TemplatePreview templateId={template.id} scale={0.28} />
                          </div>

                          {/* 悬停遮罩 */}
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                            <Button
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700 text-white"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCreate(template);
                              }}
                            >
                              <Check className="w-3.5 h-3.5 mr-1.5" />
                              使用
                            </Button>
                          </div>
                        </div>

                        {/* 模板名称 */}
                        <div className="mt-3 text-center">
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {template.name}
                          </span>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">
                            {template.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* 预览弹窗 */}
        <AnimatePresence>
          {previewTarget && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setPreviewTarget(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-950 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* 预览头部 */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {previewTarget.isBlank ? '空白模板' : previewTarget.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {previewTarget.isBlank ? '从一张白纸开始创建' : previewTarget.description}
                    </p>
                  </div>
                  <button
                    onClick={() => setPreviewTarget(null)}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                {/* 预览内容 */}
                <div className="flex-1 overflow-auto p-8 bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                  <div className="bg-white dark:bg-gray-950 rounded-lg shadow-xl overflow-hidden">
                    <TemplatePreview
                      templateId={previewTarget.isBlank ? 'modern' : previewTarget.id}
                      scale={0.6}
                    />
                  </div>
                </div>

                {/* 预览底部 */}
                <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950">
                  <Button variant="outline" onClick={() => setPreviewTarget(null)}>
                    取消
                  </Button>
                  <Button
                    onClick={() => handleCreate(previewTarget)}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    使用此模板
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

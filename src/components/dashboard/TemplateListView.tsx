'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useResumeStore } from '@/store/useResumeStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TemplatePreview } from '@/components/templates/TemplatePreview';
import { DEFAULT_TEMPLATES, getTemplateById, getTemplateComponent } from '@/config/registry';
import { PREVIEW_DATA } from '@/utils/preview-data';
import { ResumeData } from '@/types/resume-types';
import { Check, X, Eye } from 'lucide-react';

interface TemplateListViewProps {
  onBack: () => void;
}

export function TemplateListView({ onBack }: TemplateListViewProps) {
  const router = useRouter();
  const { createResume } = useResumeStore();
  const [previewTemplate, setPreviewTemplate] = useState<string | null>(null);

  const handleUseTemplate = (templateId: string) => {
    const newId = createResume(templateId);
    router.push(`/workbench?id=${newId}`);
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">模板</h1>
        <p className="text-sm text-muted-foreground mt-1">
          选择一个模板开始创建你的简历
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4 max-w-[2000px] mx-auto">
        {DEFAULT_TEMPLATES.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.08 }}
          >
            <Card
              className="overflow-hidden hover:shadow-lg hover:border-primary/40 transition-all cursor-pointer aspect-[1/1.414] relative group"
              onClick={() => setPreviewTemplate(template.id)}
            >
              {/* A4比例模板预览区 */}
              <div className="absolute inset-0 bg-muted/30 overflow-hidden">
                <TemplatePreview templateId={template.id} scale={0.35} />
              </div>
              
              {/* 遮罩信息区 */}
              <div className="absolute bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-medium truncate">{template.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {template.description}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="shrink-0"
                    style={{
                      borderColor: template.colorScheme.primary,
                      color: template.colorScheme.primary,
                    }}
                  >
                    {template.layout}
                  </Badge>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewTemplate(template.id);
                    }}
                  >
                    <Eye className="w-3.5 h-3.5 mr-1.5" />
                    预览
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUseTemplate(template.id);
                    }}
                  >
                    使用此模板
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {previewTemplate && (
        <TemplatePreviewModal
          templateId={previewTemplate}
          onClose={() => setPreviewTemplate(null)}
          onUse={() => handleUseTemplate(previewTemplate)}
        />
      )}
    </>
  );
}

interface TemplatePreviewModalProps {
  templateId: string;
  onClose: () => void;
  onUse: () => void;
}

function TemplatePreviewModal({ templateId, onClose, onUse }: TemplatePreviewModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    if (!contentRef.current) return;

    const updateScale = () => {
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      // A4 尺寸: 210mm x 297mm ≈ 793.7px x 1122.5px at 96dpi
      const a4Width = 793.7;
      const a4Height = 1122.5;
      
      // 预留边距空间
      const paddingX = 80;
      const paddingY = 160;
      
      const availableWidth = viewportWidth - paddingX;
      const availableHeight = viewportHeight - paddingY;
      
      const scaleX = availableWidth / a4Width;
      const scaleY = availableHeight / a4Height;
      
      // 取较小值，确保完整显示
      const newScale = Math.min(scaleX, scaleY, 0.85);
      setScale(newScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // 点击背景关闭弹窗
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === modalRef.current) {
      onClose();
    }
  };

  const template = getTemplateById(templateId);
  if (!template) return null;

  const previewData: ResumeData = {
    ...PREVIEW_DATA,
    templateId,
    globalSettings: {
      ...PREVIEW_DATA.globalSettings,
      themeColor: template.colorScheme.primary,
    },
  };

  const TemplateComponent = getTemplateComponent(template.layout);

  const PREVIEW_SCALE = 0.529166667;
  const PREVIEW_WIDTH = 420; // 210mm * 0.529 ≈ 420px
  const PREVIEW_HEIGHT = 594; // 297mm * 0.529 ≈ 594px

  return (
    <div 
      ref={modalRef}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      {/* 白色卡片容器 */}
      <div className="relative bg-background rounded-xl shadow-2xl flex flex-col max-w-[680px] w-full overflow-hidden">
        {/* 头部标题 */}
        <div className="flex items-center justify-between px-6 py-4 border-b shrink-0">
          <h3 className="font-semibold text-lg">{template?.name}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* A4 简历预览区域 - 固定尺寸容器 */}
        <div className="flex items-center justify-center py-8 bg-muted/30 overflow-hidden">
          <div
            className="relative bg-white shadow-md ring-1 ring-border/50 overflow-hidden"
            style={{
              width: `${PREVIEW_WIDTH}px`,
              height: `${PREVIEW_HEIGHT}px`,
            }}
          >
            <div
              className="absolute top-0 left-0 bg-white"
              style={{
                width: '210mm',
                height: '297mm',
                transform: `scale(${PREVIEW_SCALE})`,
                transformOrigin: 'top left',
              }}
            >
              <TemplateComponent data={previewData} template={template} />
            </div>
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="px-6 py-4 border-t shrink-0 flex justify-center">
          <button
            onClick={onUse}
            className="w-full px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium shadow-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            使用此模板
          </button>
        </div>
      </div>
    </div>
  );
}

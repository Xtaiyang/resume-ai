'use client';

import React, { useMemo, useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getTemplateComponent, getTemplateById } from '@/config/registry';
import { normalizeFontFamily } from '@/lib/utils';
import { PREVIEW_DATA } from '@/utils/preview-data';
import { ResumeData } from '@/types/resume-types';
import { ResumeTemplate } from '@/types/template';

interface TemplatePreviewProps {
  templateId: string;
  scale?: number;
  themeColor?: string;
}

export function TemplatePreview({ templateId, scale = 0.3, themeColor }: TemplatePreviewProps) {
  const template = useMemo(() => getTemplateById(templateId), [templateId]);
  const TemplateComponent = useMemo(
    () => (template ? getTemplateComponent(template.layout) : null),
    [template]
  );

  if (!template || !TemplateComponent) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-muted">
        <p className="text-muted-foreground">模板加载失败</p>
      </div>
    );
  }

  const previewData: ResumeData = {
    ...PREVIEW_DATA,
    templateId,
    globalSettings: {
      ...PREVIEW_DATA.globalSettings,
      themeColor: themeColor || template.colorScheme.primary,
    },
  };

  return (
    <div
      className="w-[210mm] h-[297mm] bg-white origin-top-left"
      style={{
        transform: `scale(${scale})`,
        fontFamily: normalizeFontFamily(previewData.globalSettings.fontFamily),
      }}
    >
      <TemplateComponent data={previewData} template={template} />
    </div>
  );
}

interface TemplateCardPreviewProps {
  templateId: string;
  selected?: boolean;
  onSelect?: () => void;
  onPreview?: () => void;
}

export function TemplateCardPreview({
  templateId,
  selected,
  onSelect,
  onPreview,
}: TemplateCardPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.24);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      const { width } = entries[0].contentRect;
      if (width > 0) {
        setScale(width / 793.7); // A4 width in px
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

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

  return (
    <div
      ref={containerRef}
      className="w-full aspect-[210/297] relative overflow-hidden cursor-pointer"
      onClick={onSelect}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="resume-preview"
          style={{
            width: '210mm',
            height: '297mm',
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          <TemplateComponent data={previewData} template={template} />
        </div>
      </div>

      {/* 底部渐变遮罩 */}
      <div className="absolute inset-x-0 bottom-0 top-[70%] pointer-events-none bg-gradient-to-t from-white via-white/90 to-transparent" />

      {/* 选中标记 */}
      {selected && (
        <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-primary flex items-center justify-center z-10">
          <CheckIcon className="w-4 h-4 text-white" />
        </div>
      )}

      {/* 预览按钮 */}
      {onPreview && (
        <button
          className="absolute bottom-3 right-3 px-3 py-1.5 text-xs bg-background/80 hover:bg-background border rounded-full shadow-sm transition-colors z-10"
          onClick={(e) => {
            e.stopPropagation();
            onPreview();
          }}
        >
          预览
        </button>
      )}
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

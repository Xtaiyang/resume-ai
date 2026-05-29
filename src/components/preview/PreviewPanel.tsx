'use client';

import React, { useMemo, useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCcw, Maximize2, Hand } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { getTemplateComponent, getTemplateById } from '@/config/registry';
import { normalizeFontFamily } from '@/lib/utils';

interface PreviewPanelProps {
  sidePanelCollapsed?: boolean;
  editPanelCollapsed?: boolean;
  previewPanelCollapsed?: boolean;
}

const MIN_SCALE = 0.3;
const MAX_SCALE = 1.5;
const DEFAULT_SCALE = 0.8;

export function PreviewPanel({
  sidePanelCollapsed = false,
  editPanelCollapsed = false,
  previewPanelCollapsed = false,
}: PreviewPanelProps) {
  const { activeResume } = useResumeStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(DEFAULT_SCALE);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef({ x: 0, y: 0 });

  const template = useMemo(
    () => getTemplateById(activeResume?.templateId || 'modern'),
    [activeResume?.templateId]
  );

  const TemplateComponent = useMemo(
    () => (template ? getTemplateComponent(template.layout) : null),
    [template]
  );

  // Auto-fit scale when container size changes
  useEffect(() => {
    if (!containerRef.current) return;

    const updateScale = () => {
      const container = containerRef.current;
      if (!container) return;

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      const a4Width = 794; // A4 width in pixels at 96 DPI
      const a4Height = 1123; // A4 height in pixels at 96 DPI

      // Calculate scale to fit the page with some padding
      const scaleX = (containerWidth - 48) / a4Width;
      const scaleY = (containerHeight - 48) / a4Height;
      const fitScale = Math.min(scaleX, scaleY, DEFAULT_SCALE);

      setScale(Math.max(MIN_SCALE, Math.min(fitScale, MAX_SCALE)));
    };

    const observer = new ResizeObserver(updateScale);
    observer.observe(containerRef.current);

    updateScale();

    return () => observer.disconnect();
  }, [sidePanelCollapsed, editPanelCollapsed]);

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.1, MAX_SCALE));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.1, MIN_SCALE));
  };

  const handleReset = () => {
    setScale(DEFAULT_SCALE);
    setPosition({ x: 0, y: 0 });
  };

  const handleFit = () => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const containerWidth = container.clientWidth;
    const a4Width = 794;
    const fitScale = (containerWidth - 48) / a4Width;
    setScale(Math.max(MIN_SCALE, Math.min(fitScale, MAX_SCALE)));
    setPosition({ x: 0, y: 0 });
  };

  // Drag handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    // Only left mouse button
    if (e.button !== 0) return;
    // Don't drag if clicking on buttons or interactive elements
    if ((e.target as HTMLElement).closest('button, a, input, textarea, select')) return;
    
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    e.preventDefault();
  }, [position]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Handle wheel zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.05 : 0.05;
      setScale((prev) => Math.max(MIN_SCALE, Math.min(prev + delta, MAX_SCALE)));
    }
  }, []);

  if (!activeResume || !TemplateComponent) {
    return (
      <div className="h-full flex items-center justify-center bg-muted/30">
        <p className="text-muted-foreground">暂无预览内容</p>
      </div>
    );
  }

  const fontFamily = normalizeFontFamily(activeResume.globalSettings?.fontFamily);

  return (
    <div className="h-full flex flex-col bg-muted/20">
      {/* Toolbar */}
      <div className="h-12 border-b bg-background flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-2">
          <Hand className={cn("w-4 h-4", isDragging ? "text-primary" : "text-muted-foreground")} />
          <span className="text-sm font-medium text-muted-foreground">预览</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleZoomOut}
            disabled={scale <= MIN_SCALE}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>

          <div className="w-32">
            <Slider
              value={[scale]}
              min={MIN_SCALE}
              max={MAX_SCALE}
              step={0.05}
              onValueChange={(value) => setScale(value[0])}
            />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleZoomIn}
            disabled={scale >= MAX_SCALE}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>

          <span className="text-xs text-muted-foreground w-12 text-center">
            {Math.round(scale * 100)}%
          </span>

          <div className="w-px h-4 bg-border mx-1" />

          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
          </Button>

          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleFit}>
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Preview Area */}
      <div
        ref={containerRef}
        className={cn(
          'flex-1 overflow-hidden relative select-none',
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        )}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        {/* Center point for scaling */}
        <div
          ref={contentRef}
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 0.1s ease-out',
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="shadow-2xl"
          >
            <div
              id="resume-preview"
              className="w-[210mm] min-h-[297mm] bg-white"
              style={{
                fontFamily,
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              }}
            >
              <TemplateComponent data={activeResume} template={template!} />
            </div>
          </motion.div>
        </div>

        {/* Page indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full border shadow-sm pointer-events-none">
          <span className="text-xs text-muted-foreground">A4 页面预览</span>
        </div>

        {/* Drag hint */}
        <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-full border shadow-sm pointer-events-none">
          <span className="text-xs text-muted-foreground">按住拖拽移动</span>
        </div>
      </div>
    </div>
  );
}

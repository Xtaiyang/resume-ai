'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  ZoomIn,
  ZoomOut,
  AlignCenterHorizontal,
} from 'lucide-react';
import { TransformWrapper, TransformComponent, ReactZoomPanPinchRef } from 'react-zoom-pan-pinch';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { getTemplateComponent } from '@/config/registry';
import { ResumeTemplate } from '@/types/template';

interface PreviewCanvasProps {
  scale?: number;
}

// A4 size in PDF points (1pt = 1/72 inch)
const A4_WIDTH_PT = 595.28;
const A4_HEIGHT_PT = 841.89;

function Dock({
  transformRef,
}: {
  transformRef: React.RefObject<ReactZoomPanPinchRef | null>;
}) {
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center print:hidden pointer-events-auto">
      <div
        className={cn(
          'flex items-center gap-1 px-2 py-1.5 rounded-full',
          'bg-popover/90 border border-border',
          'shadow-xl backdrop-blur-sm'
        )}
      >
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full"
          onClick={() => transformRef.current?.zoomOut(0.1)}
        >
          <ZoomOut className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full"
          onClick={() => transformRef.current?.centerView()}
        >
          <AlignCenterHorizontal className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full"
          onClick={() => transformRef.current?.zoomIn(0.1)}
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export function PreviewCanvas({ scale: externalScale }: PreviewCanvasProps) {
  const { activeResume } = useResumeStore();
  const transformRef = useRef<ReactZoomPanPinchRef>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [initialScale, setInitialScale] = useState(0.8);

  // Calculate optimal scale to fit A4 page in the container
  const calculateOptimalScale = useCallback(() => {
    if (!containerRef.current) return 0.8;
    
    const containerWidth = containerRef.current.clientWidth;
    const containerHeight = containerRef.current.clientHeight;
    
    // Leave some padding (64px on each side)
    const availableWidth = containerWidth - 128;
    const availableHeight = containerHeight - 128;
    
    const scaleX = availableWidth / A4_WIDTH_PT;
    const scaleY = availableHeight / A4_HEIGHT_PT;
    
    // Use the smaller scale to ensure the whole page fits
    const optimalScale = Math.min(scaleX, scaleY);
    
    return Math.max(optimalScale, 0.3);
  }, []);

  useEffect(() => {
    const updateScale = () => {
      const scale = calculateOptimalScale();
      setInitialScale(scale);
      
      // Apply the scale to the transform wrapper
      if (transformRef.current) {
        transformRef.current.centerView(scale, 0, 'easeOut');
      }
    };

    // Initial calculation
    const timer = setTimeout(updateScale, 100);

    // Use ResizeObserver to track container size changes
    const resizeObserver = new ResizeObserver(() => {
      updateScale();
    });
    
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    
    return () => {
      clearTimeout(timer);
      resizeObserver.disconnect();
    };
  }, [calculateOptimalScale]);

  if (!activeResume) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">请先选择一个简历</p>
      </div>
    );
  }

  const TemplateComponent = getTemplateComponent(activeResume.templateId);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative h-full w-full',
        'overflow-visible bg-muted/30'
      )}
    >
      <TransformWrapper
        ref={transformRef}
        centerOnInit
        maxScale={5}
        minScale={0.3}
        initialScale={initialScale}
        limitToBounds={false}
        wheel={{ step: 0.001 }}
        panning={{ disabled: false }}
      >
        <TransformComponent
          wrapperClass="h-full! w-full!"
          contentClass="flex items-center justify-center min-h-full min-w-full"
        >
          {/* A4 Paper */}
          <div
            className={cn(
              'bg-white shadow-xl',
              'print:shadow-none'
            )}
            style={{
              width: `${A4_WIDTH_PT}px`,
              height: `${A4_HEIGHT_PT}px`,
            }}
          >
            <div className="w-full h-full">
              <TemplateComponent
                data={activeResume}
                template={{
                  id: activeResume.templateId,
                  layout: activeResume.templateId,
                  name: activeResume.templateId,
                  colorScheme: {
                    primary: activeResume.globalSettings?.themeColor || '#3B82F6',
                    background: '#ffffff',
                    text: '#1f2937',
                  },
                } as ResumeTemplate}
              />
            </div>
          </div>
        </TransformComponent>
      </TransformWrapper>

      <Dock transformRef={transformRef} />
    </div>
  );
}

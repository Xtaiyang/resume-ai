'use client';

import React from 'react';
import {
  Palette,
  Type,
  Layout,
  Image,
  Settings,
  Eye,
  EyeOff,
  GripVertical,
  ChevronUp,
  ChevronDown,
  Trash2,
  FileText,
  Download,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { THEME_COLORS, MenuSection } from '@/types/resume-types';
import { DEFAULT_TEMPLATES, TEMPLATE_REGISTRY } from '@/config/registry';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function RightSidebar() {
  const { activeResume, updateGlobalSettings, setThemeColor, toggleSectionVisibility, setTemplate } = useResumeStore();
  const globalSettings = activeResume?.globalSettings || {};
  const themeColor = globalSettings.themeColor || '#3B82F6';
  const fontSize = globalSettings.fontSize || 14;
  const lineHeight = globalSettings.lineHeight || 'normal';
  const pagePadding = globalSettings.pagePadding || 40;

  const menuSections = activeResume?.menuSections || [];

  return (
    <div className="h-full flex flex-col">
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {/* 切换模板 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-medium">切换模板</h3>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start">
                  <div className="w-8 h-10 rounded border border-border mr-3 bg-muted/50 flex items-center justify-center text-xs text-muted-foreground">
                    模板
                  </div>
                  选择简历模板
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64 p-2" align="start">
                <div className="grid grid-cols-2 gap-2">
                  {TEMPLATE_REGISTRY.map((entry) => (
                    <button
                      key={entry.config.id}
                      onClick={() => setTemplate(entry.config.id)}
                      className={cn(
                        'flex flex-col items-center gap-1 p-2 rounded-lg border transition-all hover:bg-muted/50',
                        activeResume?.templateId === entry.config.id
                          ? 'border-primary bg-primary/10'
                          : 'border-border'
                      )}
                    >
                      <div className="w-10 h-14 rounded bg-muted/50 border border-border flex items-center justify-center text-xs text-muted-foreground">
                        {entry.config.name?.charAt(0) || 'T'}
                      </div>
                      <span className="text-xs text-center">{entry.config.name}</span>
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <Separator />

          {/* Section Visibility */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-medium">模块显示</h3>
            </div>

            <div className="space-y-1">
              {menuSections
                .sort((a, b) => a.order - b.order)
                .map((section) => (
                  <div
                    key={section.id}
                    className={cn(
                      'flex items-center gap-2 p-2 rounded-lg transition-colors',
                      'hover:bg-muted/50'
                    )}
                  >
                    <GripVertical className="w-3 h-3 text-muted-foreground/40 cursor-grab" />
                    <span className="text-sm flex-1">{section.title}</span>
                    <Switch
                      checked={section.enabled}
                      onCheckedChange={() => toggleSectionVisibility(section.id)}
                      className="scale-75"
                    />
                  </div>
                ))}
            </div>
          </div>

          <Separator />

          {/* Theme Color */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-medium">主题颜色</h3>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  style={{ borderLeftColor: themeColor, borderLeftWidth: 4 }}
                >
                  <div
                    className="w-5 h-5 rounded-full mr-2"
                    style={{ backgroundColor: themeColor }}
                  />
                  {themeColor}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-3">
                <div className="flex gap-2 flex-wrap w-40">
                  {THEME_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setThemeColor(color)}
                      className={cn(
                        'w-8 h-8 rounded-full border-2 transition-transform hover:scale-110',
                        themeColor === color ? 'border-foreground scale-110' : 'border-transparent'
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <Separator />

          {/* Typography */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-medium">字体排版</h3>
            </div>

            <div className="space-y-3">
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">字体大小: {fontSize}px</Label>
                <Slider
                  value={[fontSize]}
                  onValueChange={([value]) => updateGlobalSettings({ fontSize: value })}
                  min={12}
                  max={18}
                  step={1}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">行高</Label>
                <div className="flex gap-2">
                  {[
                    { value: 'normal', label: '紧凑' },
                    { value: 'relaxed', label: '舒适' },
                    { value: 'loose', label: '宽松' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => updateGlobalSettings({ lineHeight: option.value as any })}
                      className={cn(
                        'flex-1 p-2 rounded-lg border text-xs transition-all',
                        lineHeight === option.value
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-muted/50 hover:bg-muted'
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Page Layout */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Layout className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-medium">页面布局</h3>
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">页边距: {pagePadding}px</Label>
              <Slider
                value={[pagePadding]}
                onValueChange={([value]) => updateGlobalSettings({ pagePadding: value })}
                min={20}
                max={60}
                step={5}
              />
            </div>
          </div>

          <Separator />

          {/* 简历导出 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-medium">简历导出</h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                PDF 导出
              </Button>
              <Button variant="outline" size="sm">
                Word 导出
              </Button>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

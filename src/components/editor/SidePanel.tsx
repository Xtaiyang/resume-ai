'use client';

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layout,
  Type,
  Palette,
  Plus,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { THEME_COLORS } from '@/types/resume-types';
import { DEFAULT_TEMPLATES } from '@/config/registry';
import { generateUUID } from '@/utils/uuid';

interface SidePanelProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

function SettingCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className={cn('border shadow-sm', 'bg-card border-border')}>
      <CardHeader className="p-4 pb-2">
        <CardTitle className="flex items-center gap-2 text-base font-medium">
          <Icon className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground">{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-2">{children}</CardContent>
    </Card>
  );
}

export function SidePanel({ collapsed = false, onToggleCollapse }: SidePanelProps) {
  const {
    activeResume,
    setActiveSection,
    toggleSectionVisibility,
    updateGlobalSettings,
    setThemeColor,
    setTemplate,
    addCustomSection,
  } = useResumeStore();

  const { menuSections = [], globalSettings = {}, templateId } = activeResume || {};
  const { themeColor = THEME_COLORS[0], fontSize = 14, lineHeight = 'normal' } = globalSettings;

  const lineHeightOptions = [
    { value: 'normal', label: '默认' },
    { value: 'relaxed', label: '适中' },
    { value: 'loose', label: '宽松' },
  ];

  const handleCreateCustomSection = () => {
    const sectionId = `custom-${generateUUID()}`;
    addCustomSection(sectionId);
  };

  if (collapsed) {
    return (
      <div className="h-full flex flex-col items-center py-4 bg-background border-r border-border">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className="h-9 w-9 rounded-full mb-4"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <div className="flex flex-col items-center gap-3">
          {menuSections
            ?.sort((a, b) => a.order - b.order)
            .map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  'flex flex-col items-center p-2 rounded-lg transition-all',
                  activeResume?.activeSection === section.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted'
                )}
              >
                <span className="text-lg">{section.icon}</span>
              </button>
            ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className={cn(
        'w-full h-full overflow-y-auto',
        'bg-background border-r border-border'
      )}
      animate={{ width: collapsed ? 60 : '100%' }}
      transition={{ duration: 0.2 }}
    >
      <div className="p-4 space-y-4">
        {/* 折叠按钮 */}
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="h-8 w-8 rounded-full"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>

        {/* 模块管理 */}
        <SettingCard icon={Layout} title="模块管理">
          <div className="space-y-3">
            {menuSections
              ?.sort((a, b) => a.order - b.order)
              .map((section) => (
                <div
                  key={section.id}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-lg',
                    'bg-muted/50 hover:bg-muted transition-colors',
                    activeResume?.activeSection === section.id && 'bg-primary/10 ring-1 ring-primary/20'
                  )}
                >
                  <span className="text-lg">{section.icon}</span>
                  <button
                    className="flex-1 text-left text-sm font-medium truncate"
                    onClick={() => setActiveSection(section.id)}
                  >
                    {section.title}
                  </button>
                  <Switch
                    checked={section.enabled}
                    onCheckedChange={() => toggleSectionVisibility(section.id)}
                    size="sm"
                  />
                  <span className="text-muted-foreground">
                    {section.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </span>
                </div>
              ))}

            <Button
              variant="outline"
              size="sm"
              className="w-full mt-2"
              onClick={handleCreateCustomSection}
            >
              <Plus className="w-4 h-4 mr-2" />
              添加自定义模块
            </Button>
          </div>
        </SettingCard>

        {/* 模板选择 */}
        <SettingCard icon={Type} title="模板选择">
          <div className="grid grid-cols-2 gap-2">
            {DEFAULT_TEMPLATES.map((template) => (
              <button
                key={template.id}
                onClick={() => setTemplate(template.id)}
                className={cn(
                  'p-3 rounded-lg border text-center text-sm font-medium transition-all',
                  templateId === template.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-muted/50 hover:bg-muted'
                )}
              >
                {template.name}
              </button>
            ))}
          </div>
        </SettingCard>

        {/* 样式设置 */}
        <SettingCard icon={Palette} title="样式设置">
          <div className="space-y-6">
            {/* 主题色 */}
            <div className="space-y-3">
              <Label className="text-sm">主题颜色</Label>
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

            {/* 字体大小 */}
            <div className="space-y-3">
              <Label className="text-sm">字体大小: {fontSize}px</Label>
              <Slider
                value={[fontSize]}
                onValueChange={([value]) => updateGlobalSettings({ fontSize: value })}
                min={12}
                max={18}
                step={1}
              />
            </div>

            {/* 行高 */}
            <div className="space-y-3">
              <Label className="text-sm">行高</Label>
              <div className="flex gap-2">
                {lineHeightOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateGlobalSettings({ lineHeight: option.value as any })}
                    className={cn(
                      'flex-1 p-2 rounded-lg border text-sm transition-all',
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
        </SettingCard>
      </div>
    </motion.div>
  );
}

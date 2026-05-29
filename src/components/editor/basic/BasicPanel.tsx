'use client';

import React, { useCallback } from 'react';
import { PlusCircle, GripVertical, Trash2, Upload, User } from 'lucide-react';
import { Reorder, AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Field } from '../Field';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { CustomFieldType } from '@/types/resume-types';
import { generateUUID } from '@/utils/uuid';

const itemAnimations = {
  initial: { opacity: 0, y: 0 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 0 },
  transition: { type: 'spring' as const, stiffness: 500, damping: 50, mass: 1 },
};

interface CustomFieldItemProps {
  field: CustomFieldType;
  onUpdate: (field: CustomFieldType) => void;
  onDelete: (id: string) => void;
  onReorderEnd: () => void;
}

const CustomFieldItem: React.FC<CustomFieldItemProps> = ({
  field,
  onUpdate,
  onDelete,
  onReorderEnd,
}) => {
  return (
    <Reorder.Item
      value={field}
      id={field.id}
      className="group touch-none list-none"
      onDragEnd={onReorderEnd}
    >
      <motion.div
        {...itemAnimations}
        className={cn(
          'grid grid-cols-[auto,1fr,1fr,auto] gap-3 items-center p-3',
          'bg-card rounded-xl',
          'border border-border',
          'transition-all duration-200',
          'hover:border-primary/20',
          !field.visible && 'opacity-60'
        )}
      >
        <div className="flex items-center justify-center cursor-grab active:cursor-grabbing">
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </div>
        <Field
          value={field.label}
          onChange={(value) => onUpdate({ ...field, label: value })}
          placeholder="字段名"
          className="bg-background/50 border-border focus:border-primary"
        />
        <Field
          value={field.value}
          onChange={(value) => onUpdate({ ...field, value })}
          placeholder="字段值"
          className="bg-background/50 border-border focus:border-primary"
        />
        <div className="flex items-center gap-2">
          <Switch
            checked={field.visible}
            onCheckedChange={(checked) => onUpdate({ ...field, visible: checked })}
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => onDelete(field.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </Reorder.Item>
  );
};

export default function BasicPanel() {
  const { activeResume, updateBasicInfo, updateCustomFields } = useResumeStore();
  const { customFields = [] } = activeResume || {};
  const basicInfo = activeResume?.basicInfo;

  if (!basicInfo) return null;

  const handleAddField = () => {
    const newField: CustomFieldType = {
      id: generateUUID(),
      icon: '📝',
      label: '',
      value: '',
      visible: true,
    };
    updateCustomFields([...customFields, newField]);
  };

  const handleUpdateField = useCallback(
    (updatedField: CustomFieldType) => {
      const newFields = customFields.map((f) =>
        f.id === updatedField.id ? updatedField : f
      );
      updateCustomFields(newFields);
    },
    [customFields, updateCustomFields]
  );

  const handleDeleteField = useCallback(
    (id: string) => {
      updateCustomFields(customFields.filter((f) => f.id !== id));
    },
    [customFields, updateCustomFields]
  );

  const handleReorderEnd = useCallback(() => {
    // Fields are already reordered by framer-motion
  }, []);

  return (
    <div className="space-y-6">
      {/* 基本信息 */}
      <div className={cn('space-y-4 p-4 rounded-lg', 'bg-card border-border')}>
        <h3 className="text-base font-medium">基本信息</h3>
        <div className="grid grid-cols-3 gap-4">
          {/* 头像上传 */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">头像</label>
            <div className="flex items-center gap-3">
              <div className="relative">
                {basicInfo.photoUrl ? (
                  <img
                    src={basicInfo.photoUrl}
                    alt="头像"
                    className="w-16 h-16 rounded-full object-cover border-2 border-border"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center border-2 border-dashed border-border">
                    <User className="w-6 h-6 text-muted-foreground" />
                  </div>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = 'image/*';
                  input.onchange = (e) => {
                    const file = (e.target as HTMLInputElement).files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (e) => {
                        updateBasicInfo({ photoUrl: e.target?.result as string });
                      };
                      reader.readAsDataURL(file);
                    }
                  };
                  input.click();
                }}
              >
                <Upload className="w-4 h-4 mr-1" />
                上传
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">姓名</label>
            <Input
              value={basicInfo.name || ''}
              onChange={(e) => updateBasicInfo({ name: e.target.value })}
              placeholder="请输入姓名"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">电话</label>
            <Input
              value={basicInfo.phone || ''}
              onChange={(e) => updateBasicInfo({ phone: e.target.value })}
              placeholder="请输入电话"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">邮箱</label>
            <Input
              value={basicInfo.email || ''}
              onChange={(e) => updateBasicInfo({ email: e.target.value })}
              placeholder="请输入邮箱"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">职位</label>
            <Input
              value={basicInfo.position || ''}
              onChange={(e) => updateBasicInfo({ position: e.target.value })}
              placeholder="请输入期望职位"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">学历</label>
            <Input
              value={basicInfo.xueli || ''}
              onChange={(e) => updateBasicInfo({ xueli: e.target.value })}
              placeholder="请输入学历"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">专业</label>
            <Input
              value={basicInfo.major || ''}
              onChange={(e) => updateBasicInfo({ major: e.target.value })}
              placeholder="请输入专业"
            />
          </div>
          <div className="space-y-2 col-span-2">
            <label className="text-sm text-muted-foreground">学校</label>
            <Input
              value={basicInfo.college || ''}
              onChange={(e) => updateBasicInfo({ college: e.target.value })}
              placeholder="请输入学校"
            />
          </div>
        </div>
      </div>

      {/* 自定义字段 */}
      <div className={cn('space-y-4 p-4 rounded-lg', 'bg-card border-border')}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-medium">自定义字段</h3>
          <Button variant="outline" size="sm" onClick={handleAddField}>
            <PlusCircle className="w-4 h-4 mr-2" />
            添加字段
          </Button>
        </div>

        <AnimatePresence>
          <Reorder.Group
            axis="y"
            values={customFields}
            onReorder={(newOrder) => {
              updateCustomFields(newOrder);
            }}
            className="space-y-3"
          >
            {customFields.map((field) => (
              <CustomFieldItem
                key={field.id}
                field={field}
                onUpdate={handleUpdateField}
                onDelete={handleDeleteField}
                onReorderEnd={handleReorderEnd}
              />
            ))}
          </Reorder.Group>
        </AnimatePresence>

        {customFields.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">
            暂无自定义字段，点击上方按钮添加
          </p>
        )}
      </div>
    </div>
  );
}

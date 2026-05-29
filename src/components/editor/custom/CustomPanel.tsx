'use client';

import React from 'react';
import { PlusCircle, Trash2, GripVertical } from 'lucide-react';
import { Reorder, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { CustomItem } from '@/types/resume-types';
import { generateUUID } from '@/utils/uuid';

interface CustomItemCardProps {
  item: CustomItem;
  onUpdate: (item: CustomItem) => void;
  onDelete: (id: string) => void;
}

const CustomItemCard: React.FC<CustomItemCardProps> = ({ item, onUpdate, onDelete }) => {
  return (
    <Reorder.Item value={item} id={item.id} className="list-none touch-none">
      <motion.div
        layout
        className={cn(
          'rounded-xl border bg-card overflow-hidden',
          'transition-all duration-200',
          !item.visible && 'opacity-60'
        )}
      >
        <div className="flex items-center gap-3 p-4 border-b border-border/50">
          <div className="cursor-grab active:cursor-grabbing">
            <GripVertical className="w-4 h-4 text-muted-foreground" />
          </div>
          <Switch
            checked={item.visible}
            onCheckedChange={(checked) => onUpdate({ ...item, visible: checked })}
          />
          <Input
            value={item.title}
            onChange={(e) => onUpdate({ ...item, title: e.target.value })}
            placeholder="标题"
            className="flex-1 font-medium bg-transparent border-transparent hover:bg-muted/50 focus:bg-background"
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => onDelete(item.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4">
          <Textarea
            value={item.content}
            onChange={(e) => onUpdate({ ...item, content: e.target.value })}
            placeholder="内容..."
            rows={4}
          />
        </div>
      </motion.div>
    </Reorder.Item>
  );
};

interface CustomPanelProps {
  sectionId: string;
}

export default function CustomPanel({ sectionId }: CustomPanelProps) {
  const { activeResume } = useResumeStore();
  const customData = activeResume?.customData?.[sectionId] || [];

  // Helper to update customData for this section in the store
  const updateCustomData = (items: CustomItem[]) => {
    if (!activeResume) return;
    // We need a store method for this — use the generic approach via the store's internal update
    // Since there's no dedicated method, we'll directly use set via the store
    useResumeStore.setState((state) => {
      const resume = state.activeResume;
      if (!resume || !state.activeResumeId) return state;
      const updated = {
        ...resume,
        customData: { ...resume.customData, [sectionId]: items },
        updatedAt: new Date().toISOString(),
      };
      return {
        resumes: { ...state.resumes, [state.activeResumeId]: updated },
        activeResume: updated,
      };
    });
  };

  const handleAdd = () => {
    const newItem: CustomItem = {
      id: generateUUID(),
      title: '',
      content: '',
      visible: true,
    };
    updateCustomData([...customData, newItem]);
  };

  const handleUpdate = (updatedItem: CustomItem) => {
    updateCustomData(customData.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
  };

  const handleDelete = (id: string) => {
    updateCustomData(customData.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      <Reorder.Group
        axis="y"
        values={customData}
        onReorder={updateCustomData}
        className="space-y-3"
      >
        {customData.map((item) => (
          <CustomItemCard
            key={item.id}
            item={item}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </Reorder.Group>

      {customData.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-4">
          暂无内容，点击下方按钮添加
        </p>
      )}

      <Button onClick={handleAdd} className="w-full">
        <PlusCircle className="w-4 h-4 mr-2" />
        添加项目
      </Button>
    </div>
  );
}

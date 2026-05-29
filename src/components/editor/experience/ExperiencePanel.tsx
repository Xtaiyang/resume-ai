'use client';

import React from 'react';
import { PlusCircle, GripVertical, Trash2 } from 'lucide-react';
import { Reorder, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { Experience } from '@/types/resume-types';
import { generateUUID } from '@/utils/uuid';

interface ExperienceItemProps {
  experience: Experience;
}

const ExperienceItem: React.FC<ExperienceItemProps> = ({ experience }) => {
  const { updateExperience, deleteExperience } = useResumeStore();

  const handleUpdate = (updates: Partial<Experience>) => {
    updateExperience({ ...experience, ...updates });
  };

  return (
    <Reorder.Item value={experience} id={experience.id} className="list-none touch-none">
      <motion.div
        layout
        className={cn(
          'rounded-xl border bg-card overflow-hidden',
          'transition-all duration-200',
          !experience.visible && 'opacity-60'
        )}
      >
        <div className="flex items-center gap-3 p-4 border-b border-border/50">
          <div className="cursor-grab active:cursor-grabbing">
            <GripVertical className="w-4 h-4 text-muted-foreground" />
          </div>
          <Switch
            checked={experience.visible}
            onCheckedChange={(checked) => handleUpdate({ visible: checked })}
          />
          <Input
            value={experience.company}
            onChange={(e) => handleUpdate({ company: e.target.value })}
            placeholder="公司名称"
            className="flex-1 font-medium bg-transparent border-transparent hover:bg-muted/50 focus:bg-background"
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => deleteExperience(experience.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">职位</label>
              <Input
                value={experience.position}
                onChange={(e) => handleUpdate({ position: e.target.value })}
                placeholder="担任职位"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">时间</label>
              <Input
                value={experience.date}
                onChange={(e) => handleUpdate({ date: e.target.value })}
                placeholder="2020.01 - 至今"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">工作描述</label>
            <Textarea
              value={experience.details}
              onChange={(e) => handleUpdate({ details: e.target.value })}
              placeholder="描述工作内容和成就..."
              rows={4}
            />
          </div>
        </div>
      </motion.div>
    </Reorder.Item>
  );
};

export default function ExperiencePanel() {
  const { activeResume, updateExperience, updateExperienceBatch } = useResumeStore();
  const { experience = [] } = activeResume || {};

  const handleCreate = () => {
    const newExperience: Experience = {
      id: generateUUID(),
      company: '公司名称',
      position: '职位名称',
      date: '2020.01 - 至今',
      details: '',
      visible: true,
    };
    updateExperience(newExperience);
  };

  return (
    <div className="space-y-4">
      <Reorder.Group
        axis="y"
        values={experience}
        onReorder={updateExperienceBatch}
        className="space-y-3"
      >
        {experience.map((item) => (
          <ExperienceItem key={item.id} experience={item} />
        ))}
      </Reorder.Group>

      <Button onClick={handleCreate} className="w-full">
        <PlusCircle className="w-4 h-4 mr-2" />
        添加工作经历
      </Button>
    </div>
  );
}

'use client';

import React from 'react';
import { PlusCircle, Trash2, GripVertical } from 'lucide-react';
import { Reorder, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { Education } from '@/types/resume-types';
import { generateUUID } from '@/utils/uuid';

interface EducationItemProps {
  education: Education;
}

const EducationItem: React.FC<EducationItemProps> = ({ education }) => {
  const { updateEducation, deleteEducation } = useResumeStore();

  const handleUpdate = (updates: Partial<Education>) => {
    updateEducation({ ...education, ...updates });
  };

  return (
    <Reorder.Item value={education} id={education.id} className="list-none touch-none">
      <motion.div
        layout
        className={cn(
          'rounded-xl border bg-card overflow-hidden',
          'transition-all duration-200',
          !education.visible && 'opacity-60'
        )}
      >
        <div className="flex items-center gap-3 p-4 border-b border-border/50">
          <div className="cursor-grab active:cursor-grabbing">
            <GripVertical className="w-4 h-4 text-muted-foreground" />
          </div>
          <Switch
            checked={education.visible}
            onCheckedChange={(checked) => handleUpdate({ visible: checked })}
          />
          <Input
            value={education.school}
            onChange={(e) => handleUpdate({ school: e.target.value })}
            placeholder="学校名称"
            className="flex-1 font-medium bg-transparent border-transparent hover:bg-muted/50 focus:bg-background"
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => deleteEducation(education.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">专业</label>
              <Input
                value={education.major}
                onChange={(e) => handleUpdate({ major: e.target.value })}
                placeholder="所学专业"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">学历</label>
              <Input
                value={education.degree}
                onChange={(e) => handleUpdate({ degree: e.target.value })}
                placeholder="本科/硕士"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">开始时间</label>
              <Input
                value={education.startDate}
                onChange={(e) => handleUpdate({ startDate: e.target.value })}
                placeholder="2016.09"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">结束时间</label>
              <Input
                value={education.endDate}
                onChange={(e) => handleUpdate({ endDate: e.target.value })}
                placeholder="2020.06"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">GPA/成绩</label>
            <Input
              value={education.GPA || ''}
              onChange={(e) => handleUpdate({ GPA: e.target.value })}
              placeholder="3.8/4.0 (可选)"
            />
          </div>
        </div>
      </motion.div>
    </Reorder.Item>
  );
};

export default function EducationPanel() {
  const { activeResume, updateEducation, updateEducationBatch } = useResumeStore();
  const { education = [] } = activeResume || {};

  const handleCreate = () => {
    const newEducation: Education = {
      id: generateUUID(),
      school: '学校名称',
      major: '专业名称',
      degree: '本科',
      startDate: '2016.09',
      endDate: '2020.06',
      visible: true,
    };
    updateEducation(newEducation);
  };

  return (
    <div className="space-y-4">
      <Reorder.Group
        axis="y"
        values={education}
        onReorder={updateEducationBatch}
        className="space-y-3"
      >
        {education.map((item) => (
          <EducationItem key={item.id} education={item} />
        ))}
      </Reorder.Group>

      <Button onClick={handleCreate} className="w-full">
        <PlusCircle className="w-4 h-4 mr-2" />
        添加教育经历
      </Button>
    </div>
  );
}

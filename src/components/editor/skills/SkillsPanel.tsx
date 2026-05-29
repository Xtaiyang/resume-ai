'use client';

import React, { useState } from 'react';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useResumeStore } from '@/store/useResumeStore';
import { Skill } from '@/types/resume-types';
import { generateUUID } from '@/utils/uuid';

export default function SkillsPanel() {
  const { activeResume, updateSkill } = useResumeStore();
  const { skills = [] } = activeResume || {};

  const handleAdd = () => {
    const newSkill: Skill = {
      id: generateUUID(),
      name: '新技能',
      level: '',
    };
    updateSkill([...skills, newSkill]);
  };

  const handleUpdate = (id: string, name: string) => {
    updateSkill(skills.map((s) => (s.id === id ? { ...s, name } : s)));
  };

  const handleDelete = (id: string) => {
    updateSkill(skills.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className={cn('p-4 rounded-lg', 'bg-card border-border')}>
        <h3 className="text-base font-medium mb-4">技能证书</h3>
        <div className="space-y-3">
          {skills.map((skill) => (
            <div key={skill.id} className="flex items-center gap-3">
              <Input
                value={skill.name}
                onChange={(e) => handleUpdate(skill.id, e.target.value)}
                placeholder="技能名称"
                className="flex-1"
              />
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={() => handleDelete(skill.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          {skills.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              暂无技能，点击下方按钮添加
            </p>
          )}
        </div>
      </div>

      <Button onClick={handleAdd} className="w-full">
        <PlusCircle className="w-4 h-4 mr-2" />
        添加技能
      </Button>
    </div>
  );
}

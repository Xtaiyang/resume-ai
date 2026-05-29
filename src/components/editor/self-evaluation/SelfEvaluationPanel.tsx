'use client';

import React from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export default function SelfEvaluationPanel() {
  const { activeResume, updateSelfEvaluation } = useResumeStore();
  const content = activeResume?.selfEvaluation?.content || '';

  return (
    <div className={cn('space-y-4 p-4 rounded-lg', 'bg-card border-border')}>
      <div className="space-y-2">
        <Label className="text-sm font-medium">自我评价</Label>
        <Textarea
          value={content}
          onChange={(e) => updateSelfEvaluation(e.target.value)}
          placeholder="请输入自我评价内容..."
          className="min-h-[200px] bg-background/50 border-border focus:border-primary"
        />
        <p className="text-xs text-muted-foreground">
          可以介绍自己的性格特点、工作态度、优势技能等
        </p>
      </div>
    </div>
  );
}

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
import { Project } from '@/types/resume-types';
import { generateUUID } from '@/utils/uuid';

interface ProjectItemProps {
  project: Project;
}

const ProjectItem: React.FC<ProjectItemProps> = ({ project }) => {
  const { updateProject, deleteProject } = useResumeStore();

  const handleUpdate = (updates: Partial<Project>) => {
    updateProject({ ...project, ...updates });
  };

  return (
    <Reorder.Item value={project} id={project.id} className="list-none touch-none">
      <motion.div
        layout
        className={cn(
          'rounded-xl border bg-card overflow-hidden',
          'transition-all duration-200',
          !project.visible && 'opacity-60'
        )}
      >
        <div className="flex items-center gap-3 p-4 border-b border-border/50">
          <div className="cursor-grab active:cursor-grabbing">
            <GripVertical className="w-4 h-4 text-muted-foreground" />
          </div>
          <Switch
            checked={project.visible}
            onCheckedChange={(checked) => handleUpdate({ visible: checked })}
          />
          <Input
            value={project.name}
            onChange={(e) => handleUpdate({ name: e.target.value })}
            placeholder="项目名称"
            className="flex-1 font-medium bg-transparent border-transparent hover:bg-muted/50 focus:bg-background"
          />
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => deleteProject(project.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">项目角色</label>
              <Input
                value={project.role}
                onChange={(e) => handleUpdate({ role: e.target.value })}
                placeholder="担任角色"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">时间</label>
              <Input
                value={project.date}
                onChange={(e) => handleUpdate({ date: e.target.value })}
                placeholder="2020.01 - 2020.06"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">项目描述</label>
            <Textarea
              value={project.description}
              onChange={(e) => handleUpdate({ description: e.target.value })}
              placeholder="项目描述和技术栈..."
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">技术栈</label>
            <Input
              value={project.technologies || ''}
              onChange={(e) => handleUpdate({ technologies: e.target.value })}
              placeholder="React, TypeScript, Node.js..."
            />
          </div>
        </div>
      </motion.div>
    </Reorder.Item>
  );
};

export default function ProjectPanel() {
  const { activeResume, updateProject, updateProjectBatch } = useResumeStore();
  const { projects = [] } = activeResume || {};

  const handleCreate = () => {
    const newProject: Project = {
      id: generateUUID(),
      name: '项目名称',
      role: '开发人员',
      date: '2020.01 - 2020.06',
      description: '',
      technologies: '',
      visible: true,
    };
    updateProject(newProject);
  };

  return (
    <div className="space-y-4">
      <Reorder.Group
        axis="y"
        values={projects}
        onReorder={updateProjectBatch}
        className="space-y-3"
      >
        {projects.map((item) => (
          <ProjectItem key={item.id} project={item} />
        ))}
      </Reorder.Group>

      <Button onClick={handleCreate} className="w-full">
        <PlusCircle className="w-4 h-4 mr-2" />
        添加项目经验
      </Button>
    </div>
  );
}

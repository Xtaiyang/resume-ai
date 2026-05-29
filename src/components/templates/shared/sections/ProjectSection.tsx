import React from 'react';
import { Project } from '@/types/resume-types';

interface ProjectSectionProps {
  projects: Project[];
  themeColor: string;
  lineHeight: number;
  titleClassName?: string;
  titleStyle?: React.CSSProperties;
}

export function ProjectSection({
  projects,
  themeColor,
  lineHeight,
  titleClassName = '',
  titleStyle = {},
}: ProjectSectionProps) {
  if (projects.length === 0) return null;

  return (
    <div className="mb-4">
      <h2
        className={`text-base font-semibold mb-2 pb-1 border-b ${titleClassName}`}
        style={{ color: themeColor, borderColor: `${themeColor}40`, ...titleStyle }}
      >
        🚀 项目经验
      </h2>
      <div className="space-y-3 text-sm" style={{ lineHeight }}>
        {projects.filter((p) => p.visible).map((proj) => (
          <div key={proj.id}>
            <div className="flex justify-between font-medium">
              <span>{proj.name}</span>
              <span className="text-muted-foreground">{proj.date}</span>
            </div>
            <div className="text-muted-foreground">{proj.role}</div>
            <div className="mt-1 whitespace-pre-wrap">{proj.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

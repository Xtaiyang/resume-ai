import React from 'react';
import { Skill } from '@/types/resume-types';

interface SkillSectionProps {
  skills: Skill[];
  themeColor: string;
  tagStyle?: React.CSSProperties;
  titleClassName?: string;
  titleStyle?: React.CSSProperties;
}

export function SkillSection({
  skills,
  themeColor,
  tagStyle = {},
  titleClassName = '',
  titleStyle = {},
}: SkillSectionProps) {
  if (skills.length === 0) return null;

  return (
    <div className="mb-4">
      <h2
        className={`text-base font-semibold mb-2 pb-1 border-b ${titleClassName}`}
        style={{ color: themeColor, borderColor: `${themeColor}40`, ...titleStyle }}
      >
        ⚡ 技能
      </h2>
      <div className="flex flex-wrap gap-2 text-sm">
        {skills.map((skill) => (
          <span
            key={skill.id}
            className="px-2 py-1 rounded text-xs"
            style={{ backgroundColor: `${themeColor}20`, color: themeColor, ...tagStyle }}
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}

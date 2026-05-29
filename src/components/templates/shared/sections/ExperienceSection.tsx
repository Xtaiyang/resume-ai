import React from 'react';
import { Experience } from '@/types/resume-types';

interface ExperienceSectionProps {
  experiences: Experience[];
  themeColor: string;
  lineHeight: number;
  titleClassName?: string;
  titleStyle?: React.CSSProperties;
}

export function ExperienceSection({
  experiences,
  themeColor,
  lineHeight,
  titleClassName = '',
  titleStyle = {},
}: ExperienceSectionProps) {
  if (experiences.length === 0) return null;

  return (
    <div className="mb-4">
      <h2
        className={`text-base font-semibold mb-2 pb-1 border-b ${titleClassName}`}
        style={{ color: themeColor, borderColor: `${themeColor}40`, ...titleStyle }}
      >
        💼 工作经验
      </h2>
      <div className="space-y-3 text-sm" style={{ lineHeight }}>
        {experiences.filter((e) => e.visible).map((exp) => (
          <div key={exp.id}>
            <div className="flex justify-between font-medium">
              <span>{exp.company}</span>
              <span className="text-muted-foreground">{exp.date}</span>
            </div>
            <div className="text-muted-foreground">{exp.position}</div>
            <div className="mt-1 whitespace-pre-wrap">{exp.details}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { Education } from '@/types/resume-types';

interface EducationSectionProps {
  education: Education[];
  themeColor: string;
  lineHeight: number;
  titleClassName?: string;
  titleStyle?: React.CSSProperties;
}

export function EducationSection({
  education,
  themeColor,
  lineHeight,
  titleClassName = '',
  titleStyle = {},
}: EducationSectionProps) {
  if (education.length === 0) return null;

  return (
    <div className="mb-4">
      <h2
        className={`text-base font-semibold mb-2 pb-1 border-b ${titleClassName}`}
        style={{ color: themeColor, borderColor: `${themeColor}40`, ...titleStyle }}
      >
        🎓 教育
      </h2>
      <div className="space-y-2 text-sm" style={{ lineHeight }}>
        {education.filter((e) => e.visible).map((edu) => (
          <div key={edu.id} className="flex justify-between items-start">
            <div>
              <span className="font-medium">{edu.school}</span>
              <span className="text-muted-foreground ml-2">{edu.major}</span>
            </div>
            <span className="text-muted-foreground text-xs whitespace-nowrap">
              {edu.startDate} - {edu.endDate}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import { MenuSection } from '@/types/resume-types';

interface CustomSectionProps {
  section: MenuSection;
  items: any[];
  themeColor: string;
  lineHeight: number;
  titleClassName?: string;
  titleStyle?: React.CSSProperties;
}

export function CustomSection({
  section,
  items,
  themeColor,
  lineHeight,
  titleClassName = '',
  titleStyle = {},
}: CustomSectionProps) {
  if (items.length === 0) return null;

  return (
    <div className="mb-4">
      <h2
        className={`text-base font-semibold mb-2 pb-1 border-b ${titleClassName}`}
        style={{ color: themeColor, borderColor: `${themeColor}40`, ...titleStyle }}
      >
        {section.icon} {section.title}
      </h2>
      <div className="space-y-2 text-sm" style={{ lineHeight }}>
        {items.filter((item) => item.visible).map((item) => (
          <div key={item.id}>
            <span className="font-medium">{item.title}</span>
            <p className="whitespace-pre-wrap">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

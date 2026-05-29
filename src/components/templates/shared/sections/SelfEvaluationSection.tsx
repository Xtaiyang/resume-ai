import React from 'react';
import { SelfEvaluation } from '@/types/resume-types';

interface SelfEvaluationSectionProps {
  selfEvaluation: SelfEvaluation | null | undefined;
  themeColor: string;
  lineHeight: number;
  titleClassName?: string;
  titleStyle?: React.CSSProperties;
}

export function SelfEvaluationSection({
  selfEvaluation,
  themeColor,
  lineHeight,
  titleClassName = '',
  titleStyle = {},
}: SelfEvaluationSectionProps) {
  if (!selfEvaluation?.content) return null;

  return (
    <div className="mb-4">
      <h2
        className={`text-base font-semibold mb-2 pb-1 border-b ${titleClassName}`}
        style={{ color: themeColor, borderColor: `${themeColor}40`, ...titleStyle }}
      >
        📝 自我评价
      </h2>
      <p className="text-sm whitespace-pre-wrap" style={{ lineHeight }}>
        {selfEvaluation.content}
      </p>
    </div>
  );
}

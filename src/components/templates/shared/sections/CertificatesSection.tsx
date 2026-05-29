import React from 'react';
import { Certificate } from '@/types/resume-types';

interface CertificatesSectionProps {
  certificates: Certificate[];
  themeColor: string;
  lineHeight: number;
  titleClassName?: string;
  titleStyle?: React.CSSProperties;
}

export function CertificatesSection({
  certificates,
  themeColor,
  lineHeight,
  titleClassName = '',
  titleStyle = {},
}: CertificatesSectionProps) {
  if (certificates.length === 0) return null;

  return (
    <div className="mb-4">
      <h2
        className={`text-base font-semibold mb-2 pb-1 border-b ${titleClassName}`}
        style={{ color: themeColor, borderColor: `${themeColor}40`, ...titleStyle }}
      >
        🏆 证书
      </h2>
      <div className="space-y-2 text-sm" style={{ lineHeight }}>
        {certificates.filter((c) => c.visible).map((cert) => (
          <div key={cert.id} className="flex justify-between">
            <span className="font-medium">{cert.name}</span>
            <span className="text-muted-foreground">{cert.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

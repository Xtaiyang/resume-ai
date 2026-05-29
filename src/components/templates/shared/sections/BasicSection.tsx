import React from 'react';
import { BasicInfo } from '@/types/resume-types';

interface BasicSectionProps {
  basic: BasicInfo;
  themeColor: string;
  layout?: 'left' | 'center' | 'right';
}

export function BasicSection({ basic, themeColor, layout = 'center' }: BasicSectionProps) {
  const layoutClass = layout === 'left' ? 'text-left' : layout === 'right' ? 'text-right' : 'text-center';

  return (
    <div className={`mb-4 ${layoutClass}`}>
      <h1 className="text-2xl font-bold mb-2" style={{ color: themeColor }}>
        {basic.name || '姓名'}
      </h1>
      {basic.position && (
        <p className="text-sm mb-2" style={{ color: `${themeColor}cc` }}>
          {basic.position}
        </p>
      )}
      <div className="text-sm space-x-2 flex flex-wrap justify-center gap-x-3 gap-y-1">
        {basic.phone && <span>{basic.phone}</span>}
        {basic.email && <span>{basic.email}</span>}
        {basic.location && <span>{basic.location}</span>}
      </div>
      {basic.photoUrl && (
        <div className="mt-3 flex justify-center">
          <img src={basic.photoUrl} alt="photo" className="w-20 h-24 object-cover rounded" />
        </div>
      )}
    </div>
  );
}

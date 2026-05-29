import { ResumeTemplate } from '@/types/template';

export const classicConfig: ResumeTemplate = {
  id: 'classic',
  name: '经典风格',
  description: '传统简历布局，简洁大方',
  thumbnail: 'classic',
  layout: 'classic',
  colorScheme: {
    primary: '#1e40af',
    secondary: '#64748b',
    background: '#ffffff',
    text: '#1e293b',
  },
  spacing: {
    sectionGap: 12,
    itemGap: 6,
    contentPadding: 20,
  },
  basic: {
    layout: 'left',
  },
  availableSections: ['basic', 'experience', 'education', 'projects', 'skills', 'selfEvaluation', 'certificates'],
};

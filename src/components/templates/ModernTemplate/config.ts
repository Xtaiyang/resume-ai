import { ResumeTemplate } from '@/types/template';

export const modernConfig: ResumeTemplate = {
  id: 'modern',
  name: '现代风格',
  description: '经典两栏布局，突出个人特色',
  thumbnail: 'modern',
  layout: 'modern',
  colorScheme: {
    primary: '#3B82F6',
    secondary: '#6b7280',
    background: '#ffffff',
    text: '#212529',
  },
  spacing: {
    sectionGap: 16,
    itemGap: 8,
    contentPadding: 24,
  },
  basic: {
    layout: 'center',
  },
  availableSections: ['basic', 'experience', 'education', 'projects', 'skills', 'selfEvaluation', 'certificates'],
};

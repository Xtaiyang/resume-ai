import { ResumeTemplate } from '@/types/template';

export const creativeConfig: ResumeTemplate = {
  id: 'creative',
  name: '创意风格',
  description: '富有创意的设计，展现个性',
  thumbnail: 'creative',
  layout: 'creative',
  colorScheme: {
    primary: '#ec4899',
    secondary: '#a855f7',
    background: '#fafafa',
    text: '#18181b',
  },
  spacing: {
    sectionGap: 14,
    itemGap: 6,
    contentPadding: 24,
  },
  basic: {
    layout: 'center',
  },
  availableSections: ['basic', 'experience', 'education', 'projects', 'skills', 'selfEvaluation', 'certificates'],
};

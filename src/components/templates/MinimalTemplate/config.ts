import { ResumeTemplate } from '@/types/template';

export const minimalConfig: ResumeTemplate = {
  id: 'minimal',
  name: '简约风格',
  description: '极简设计，注重内容本身',
  thumbnail: 'minimal',
  layout: 'minimal',
  colorScheme: {
    primary: '#000000',
    secondary: '#525252',
    background: '#ffffff',
    text: '#171717',
  },
  spacing: {
    sectionGap: 20,
    itemGap: 4,
    contentPadding: 32,
  },
  basic: {
    layout: 'left',
  },
  availableSections: ['basic', 'experience', 'education', 'projects', 'skills', 'selfEvaluation', 'certificates'],
};

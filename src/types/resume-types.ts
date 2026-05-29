// 简历编辑器核心类型

// 菜单模块
export interface MenuSection {
  id: string;
  title: string;
  icon: string;
  enabled: boolean;
  order: number;
}

// 全局设置
export interface GlobalSettings {
  themeColor?: string;
  fontFamily?: string;
  fontSize?: number;
  lineHeight?: 'normal' | 'relaxed' | 'loose';
  pagePadding?: number;
  templateId?: string;
}

// 基本信息
export interface BasicInfo {
  name: string;
  phone: string;
  email?: string;
  xueli?: string;
  major?: string;
  college?: string;
  sexs?: string;
  degrees?: string;
  brithDate?: string;
  ages?: string;
  nation?: string;
  photoUrl?: string;
  location?: string;
  position?: string;
}

// 自定义字段
export interface CustomFieldType {
  id: string;
  icon: string;
  label: string;
  value: string;
  visible: boolean;
}

// 教育经历
export interface Education {
  id: string;
  school: string;
  major: string;
  degree: string;
  startDate: string;
  endDate: string;
  GPA?: string;
  visible: boolean;
}

// 工作经验
export interface Experience {
  id: string;
  company: string;
  position: string;
  date: string;
  details: string;
  visible: boolean;
}

// 项目经验
export interface Project {
  id: string;
  name: string;
  role: string;
  date: string;
  description: string;
  technologies?: string;
  visible: boolean;
}

// 技能
export interface Skill {
  id: string;
  name: string;
  level?: string;
}

// 自我评价
export interface SelfEvaluation {
  content: string;
}

// 证书
export interface Certificate {
  id: string;
  name: string;
  date: string;
  issuer: string;
  visible: boolean;
}

// 自定义项目
export interface CustomItem {
  id: string;
  title: string;
  content: string;
  visible: boolean;
}

// 简历模板配置
export interface TemplateConfig {
  id: string;
  name: string;
  thumbnail?: string;
  style: 'classic' | 'modern' | 'creative' | 'minimal' | 'elegant' | 'editorial' | 'left-right' | 'timeline';
  availableSections?: string[];
}

// 完整的简历数据
export interface ResumeData {
  id: string;
  title: string;
  templateId: string;
  basicInfo: BasicInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  selfEvaluation?: SelfEvaluation;
  certificates?: Certificate[];
  customData: Record<string, CustomItem[]>;
  customFields: CustomFieldType[];
  menuSections: MenuSection[];
  globalSettings: GlobalSettings;
  activeSection: string;
  createdAt?: string;
  updatedAt?: string;
}

// 初始简历数据
export const DEFAULT_BASIC_INFO: BasicInfo = {
  name: '',
  phone: '',
  email: '',
  xueli: '',
  major: '',
  college: '',
  sexs: '',
  degrees: '',
  brithDate: '',
  ages: '',
  nation: '',
  photoUrl: '',
  location: '',
  position: '',
};

export const DEFAULT_GLOBAL_SETTINGS: GlobalSettings = {
  themeColor: '#3B82F6',
  fontFamily: 'Inter',
  fontSize: 14,
  lineHeight: 'normal',
  pagePadding: 40,
};

export const DEFAULT_MENU_SECTIONS: MenuSection[] = [
  { id: 'basic', title: '基本信息', icon: '👤', enabled: true, order: 0 },
  { id: 'experience', title: '工作经验', icon: '💼', enabled: true, order: 1 },
  { id: 'education', title: '教育经历', icon: '🎓', enabled: true, order: 2 },
  { id: 'projects', title: '项目经验', icon: '📁', enabled: true, order: 3 },
  { id: 'skills', title: '技能证书', icon: '🛠️', enabled: true, order: 4 },
  { id: 'selfEvaluation', title: '自我评价', icon: '💬', enabled: true, order: 5 },
  { id: 'certificates', title: '证书荣誉', icon: '🏆', enabled: true, order: 6 },
];

export const THEME_COLORS = [
  '#3B82F6', // blue
  '#10B981', // green
  '#F59E0B', // amber
  '#EF4444', // red
  '#8B5CF6', // violet
  '#EC4899', // pink
  '#06B6D4', // cyan
  '#84CC16', // lime
];

export const createEmptyResume = (templateId: string = 'modern'): ResumeData => ({
  id: crypto.randomUUID(),
  title: '我的简历',
  templateId,
  basicInfo: { ...DEFAULT_BASIC_INFO },
  education: [],
  experience: [],
  projects: [],
  skills: [],
  customData: {},
  customFields: [],
  menuSections: [...DEFAULT_MENU_SECTIONS],
  globalSettings: { ...DEFAULT_GLOBAL_SETTINGS, templateId },
  activeSection: 'basic',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

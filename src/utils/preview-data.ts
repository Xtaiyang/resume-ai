import { ResumeData } from '@/types/resume-types';

export const PREVIEW_DATA: ResumeData = {
  id: 'preview',
  title: '简历预览',
  templateId: 'modern',
  activeSection: 'basic',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),

  // 基本信息
  basicInfo: {
    id: 'basic-1',
    name: '张三',
    phone: '13800138000',
    email: 'zhangsan@example.com',
    position: '前端开发工程师',
    location: '北京市',
    photoUrl: ''
  },

  // 教育经历
  education: [
    {
      id: 'edu-1',
      school: '某某大学',
      major: '计算机科学与技术',
      degree: '本科',
      startDate: '2015-09',
      endDate: '2019-06',
      visible: true
    }
  ],

  // 工作经历
  experience: [
    {
      id: 'exp-1',
      company: '某互联网科技有限公司',
      position: '高级前端开发工程师',
      startDate: '2022-06',
      endDate: '至今',
      description: '负责公司核心产品的前端架构设计与技术选型，主导页面性能优化与组件封装，提升团队开发效率。',
      visible: true
    },
    {
      id: 'exp-2',
      company: '某软件开发有限公司',
      position: '前端开发工程师',
      startDate: '2020-03',
      endDate: '2022-05',
      description: '参与企业官网、后台管理系统等项目开发，负责页面交互实现、接口联调与样式还原。',
      visible: true
    }
  ],

  // 项目经验
  projects: [
    {
      id: 'proj-1',
      name: '企业综合管理系统',
      role: '前端技术负责人',
      startDate: '2023-01',
      endDate: '2023-06',
      description: '基于 React18 + TypeScript + Node.js 开发的企业级管理平台，负责模块设计、组件封装与权限控制。',
      visible: true
    }
  ],

  // 技能清单
  skills: [
    { id: 'skill-1', name: 'JavaScript', level: '熟练' },
    { id: 'skill-2', name: 'TypeScript', level: '熟练' },
    { id: 'skill-3', name: 'React', level: '精通' },
    { id: 'skill-4', name: 'Vue', level: '熟练' },
    { id: 'skill-5', name: 'Node.js', level: '掌握' }
  ],

  // 自我评价
  selfEvaluation: {
    content: '具备扎实的前端技术基础，熟悉主流框架与工程化开发流程，拥有良好的代码规范、问题解决能力与团队协作意识。'
  },

  // 证书荣誉
  certificates: [
    {
      id: 'cert-1',
      name: '全国计算机等级考试二级证书',
      issuer: '教育部教育考试院',
      date: '2018-05',
      visible: true
    }
  ],

  customData: {},

  // 菜单模块配置
  menuSections: [
    { id: 'basic', title: '基本信息', icon: '👤', enabled: true, order: 0 },
    { id: 'experience', title: '工作经验', icon: '💼', enabled: true, order: 1 },
    { id: 'education', title: '教育经历', icon: '🎓', enabled: true, order: 2 },
    { id: 'projects', title: '项目经验', icon: '📁', enabled: true, order: 3 },
    { id: 'skills', title: '技能特长', icon: '🛠️', enabled: true, order: 4 },
    { id: 'selfEvaluation', title: '自我评价', icon: '💬', enabled: true, order: 5 },
    { id: 'certificates', title: '证书荣誉', icon: '🏆', enabled: true, order: 6 }
  ],

  // 全局样式配置
  globalSettings: {
    themeColor: '#3B82F6',
    fontFamily: 'system-ui, sans-serif',
    fontSize: 14,
    lineHeight: '1.6'
  }
};
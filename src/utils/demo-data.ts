import type { UserBasicInfo, TrainingData, ResumeData } from '@/types';

export const demoUserInfo: UserBasicInfo = {
  name: '张三',
  sexs: '男',
  xueli: '本科',
  phone: '13800138000',
  email: 'zhangsan@example.com',
  skills: 'JavaScript, TypeScript, React, Node.js',
  college: '某某大学',
  major: '计算机科学与技术',
  degrees: '学士',
  brithDate: '1995-06-15',
  ages: '29',
  nation: '汉族',
};

export const demoTrainingData: TrainingData[] = [
  {
    id: 1,
    name: '前端开发进阶培训',
    trainDate: '2024-01-15',
    grades: '优秀',
    certif: '结业证书',
    details: '深入学习 React 生态系统，包括 Redux、React Router 等',
  },
  {
    id: 2,
    name: '项目管理培训',
    trainDate: '2024-03-20',
    grades: '合格',
    certif: '培训证书',
    details: '学习敏捷开发方法论和项目管理工具',
  },
];

export const demoResumeData: ResumeData = {
  jobXs: [
    {
      id: 1,
      startDate: '2022-06-01',
      endDate: '至今',
      units: '某互联网公司',
      position: '高级前端开发工程师',
      remarks: '负责公司核心产品的前端架构设计和开发',
    },
    {
      id: 2,
      startDate: '2020-03-01',
      endDate: '2022-05-31',
      units: '某科技公司',
      position: '前端开发工程师',
      remarks: '参与多个项目的开发和维护',
    },
  ],
  proje: [
    {
      id: 1,
      name: '企业管理系统',
      startDate: '2023-01-01',
      endDate: '2023-06-30',
      units: '某互联网公司',
      position: '技术负责人',
      describe: '基于 React + Node.js 的企业级管理系统',
      duties: '负责前端架构设计、核心模块开发、团队协作',
    },
  ],
};

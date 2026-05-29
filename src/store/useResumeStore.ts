import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ResumeData,
  BasicInfo,
  Education,
  Experience,
  Project,
  Skill,
  MenuSection,
  GlobalSettings,
  CustomFieldType,
  Certificate,
  CustomItem,
  createEmptyResume,
  DEFAULT_MENU_SECTIONS,
  DEFAULT_GLOBAL_SETTINGS,
} from '@/types/resume-types';

interface ResumeStore {
  // 简历列表
  resumes: Record<string, ResumeData>;
  activeResumeId: string | null;
  activeResume: ResumeData | null;

  // 简历操作
  createResume: (templateId?: string) => string;
  deleteResume: (resumeId: string) => void;
  duplicateResume: (resumeId: string) => string;
  setActiveResume: (resumeId: string) => void;
  updateResumeTitle: (title: string) => void;

  // 基本信息
  updateBasicInfo: (data: Partial<BasicInfo>) => void;

  // 教育经历
  updateEducation: (education: Education) => void;
  updateEducationBatch: (educations: Education[]) => void;
  deleteEducation: (id: string) => void;

  // 工作经验
  updateExperience: (experience: Experience) => void;
  updateExperienceBatch: (experiences: Experience[]) => void;
  deleteExperience: (id: string) => void;

  // 项目经验
  updateProject: (project: Project) => void;
  updateProjectBatch: (projects: Project[]) => void;
  deleteProject: (id: string) => void;

  // 技能
  updateSkill: (skills: Skill[]) => void;

  // 自我评价
  updateSelfEvaluation: (content: string) => void;

  // 证书
  updateCertificate: (certificate: Certificate) => void;
  updateCertificateBatch: (certificates: Certificate[]) => void;
  deleteCertificate: (id: string) => void;

  // 自定义字段
  updateCustomFields: (fields: CustomFieldType[]) => void;

  // 菜单模块
  setActiveSection: (sectionId: string) => void;
  updateMenuSections: (sections: MenuSection[]) => void;
  toggleSectionVisibility: (sectionId: string) => void;
  reorderSections: (newOrder: MenuSection[]) => void;
  addCustomSection: (sectionId: string) => void;
  removeCustomSection: (sectionId: string) => void;

  // 全局设置
  updateGlobalSettings: (settings: Partial<GlobalSettings>) => void;
  setThemeColor: (color: string) => void;
  setTemplate: (templateId: string) => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      resumes: {},
      activeResumeId: null,
      activeResume: null,

      createResume: (templateId = 'modern') => {
        const newResume = createEmptyResume(templateId);
        set((state) => ({
          resumes: { ...state.resumes, [newResume.id]: newResume },
          activeResumeId: newResume.id,
          activeResume: newResume,
        }));
        return newResume.id;
      },

      deleteResume: (resumeId) => {
        set((state) => {
          const { [resumeId]: _, ...rest } = state.resumes;
          return {
            resumes: rest,
            activeResumeId: state.activeResumeId === resumeId ? null : state.activeResumeId,
            activeResume: state.activeResumeId === resumeId ? null : state.activeResume,
          };
        });
      },

      duplicateResume: (resumeId) => {
        const { resumes } = get();
        const original = resumes[resumeId];
        if (!original) return '';

        const newResume: ResumeData = {
          ...JSON.parse(JSON.stringify(original)),
          id: crypto.randomUUID(),
          title: `${original.title} (副本)`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          resumes: { ...state.resumes, [newResume.id]: newResume },
          activeResumeId: newResume.id,
          activeResume: newResume,
        }));
        return newResume.id;
      },

      setActiveResume: (resumeId) => {
        const { resumes } = get();
        const resume = resumes[resumeId];
        if (resume) {
          set({ activeResumeId: resumeId, activeResume: resume });
        }
      },

      updateResumeTitle: (title) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, title, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateBasicInfo: (data) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          basicInfo: { ...activeResume.basicInfo, ...data },
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateEducation: (education) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const exists = activeResume.education.find((e) => e.id === education.id);
        const educationList = exists
          ? activeResume.education.map((e) => (e.id === education.id ? education : e))
          : [...activeResume.education, education];

        const updated = { ...activeResume, education: educationList, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateEducationBatch: (educations) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, education: educations, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      deleteEducation: (id) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          education: activeResume.education.filter((e) => e.id !== id),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateExperience: (experience) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const exists = activeResume.experience.find((e) => e.id === experience.id);
        const experienceList = exists
          ? activeResume.experience.map((e) => (e.id === experience.id ? experience : e))
          : [...activeResume.experience, experience];

        const updated = { ...activeResume, experience: experienceList, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateExperienceBatch: (experiences) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, experience: experiences, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      deleteExperience: (id) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          experience: activeResume.experience.filter((e) => e.id !== id),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateProject: (project) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const exists = activeResume.projects.find((p) => p.id === project.id);
        const projectList = exists
          ? activeResume.projects.map((p) => (p.id === project.id ? project : p))
          : [...activeResume.projects, project];

        const updated = { ...activeResume, projects: projectList, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateProjectBatch: (projects) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, projects, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      deleteProject: (id) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          projects: activeResume.projects.filter((p) => p.id !== id),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateSkill: (skills) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, skills, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateSelfEvaluation: (content) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          selfEvaluation: { content },
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateCertificate: (certificate) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const exists = activeResume.certificates?.find((c) => c.id === certificate.id);
        const certificates = exists
          ? (activeResume.certificates?.map((c) => (c.id === certificate.id ? certificate : c)) || [])
          : [...(activeResume.certificates || []), certificate];

        const updated = { ...activeResume, certificates, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateCertificateBatch: (certificates) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, certificates, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      deleteCertificate: (id) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          certificates: activeResume.certificates?.filter((c) => c.id !== id) || [],
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateCustomFields: (fields) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, customFields: fields, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      setActiveSection: (sectionId) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, activeSection: sectionId, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateMenuSections: (sections) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, menuSections: sections, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      toggleSectionVisibility: (sectionId) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          menuSections: activeResume.menuSections.map((s) =>
            s.id === sectionId ? { ...s, enabled: !s.enabled } : s
          ),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      reorderSections: (newOrder) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = { ...activeResume, menuSections: newOrder, updatedAt: new Date().toISOString() };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      addCustomSection: (sectionId) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const newSection: MenuSection = {
          id: sectionId,
          title: sectionId,
          icon: '📝',
          enabled: true,
          order: activeResume.menuSections.length,
        };

        const updated = {
          ...activeResume,
          menuSections: [...activeResume.menuSections, newSection],
          customData: { ...activeResume.customData, [sectionId]: [] },
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      removeCustomSection: (sectionId) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const { [sectionId]: _, ...restCustomData } = activeResume.customData;
        const updated = {
          ...activeResume,
          menuSections: activeResume.menuSections.filter((s) => s.id !== sectionId),
          customData: restCustomData,
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      updateGlobalSettings: (settings) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          globalSettings: { ...activeResume.globalSettings, ...settings },
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      setThemeColor: (color) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          globalSettings: { ...activeResume.globalSettings, themeColor: color },
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },

      setTemplate: (templateId) => {
        const { activeResumeId, activeResume } = get();
        if (!activeResumeId || !activeResume) return;

        const updated = {
          ...activeResume,
          templateId,
          globalSettings: { ...activeResume.globalSettings, templateId },
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          resumes: { ...state.resumes, [activeResumeId]: updated },
          activeResume: updated,
        }));
      },
    }),
    {
      name: 'resume-storage',
      partialize: (state) => ({
        resumes: state.resumes,
        activeResumeId: state.activeResumeId,
      }),
    }
  )
);

import { create } from 'zustand';
import type {
  AppState,
  UserBasicInfo,
  TrainingData,
  ResumeData,
  Template,
  ResumeContent,
} from '@/types';

const defaultTemplates: Template[] = [
  { id: '1', name: 'Azurill', thumbnail: '', style: 'modern' },
  { id: '2', name: 'Bronzor', thumbnail: '', style: 'professional' },
  { id: '3', name: 'Chikorita', thumbnail: '', style: 'creative' },
  { id: '4', name: 'Ditgar', thumbnail: '', style: 'minimal' },
];

interface AppStore extends AppState {
  // Actions
  setToken: (token: string | null) => void;
  setUserInfo: (userInfo: UserBasicInfo | null) => void;
  setTrainingData: (data: TrainingData[]) => void;
  setResumeData: (data: ResumeData | null) => void;
  setSelectedTemplate: (templateId: string) => void;
  setTemplates: (templates: Template[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setIsDemo: (isDemo: boolean) => void;
  resetState: () => void;
}

const initialState: AppState = {
  token: null,
  userInfo: null,
  trainingData: [],
  resumeData: null,
  selectedTemplate: '1',
  templates: defaultTemplates,
  isLoading: false,
  error: null,
  isDemo: false,
};

export const useAppStore = create<AppStore>((set) => ({
  ...initialState,

  setToken: (token) => set({ token }),
  setUserInfo: (userInfo) => set({ userInfo }),
  setTrainingData: (data) => set({ trainingData: data }),
  setResumeData: (data) => set({ resumeData: data }),
  setSelectedTemplate: (templateId) => set({ selectedTemplate: templateId }),
  setTemplates: (templates) => set({ templates }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  resetState: () => set(initialState),
}));

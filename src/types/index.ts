// 用户基本信息
export interface UserBasicInfo {
  name: string;
  sexs: string;
  xueli: string;
  phone: string;
  email?: string;
  skills: string | null;
  college: string;
  major: string;
  degrees: string;
  brithDate: string;
  ages: string;
  nation: string;
}

// 培训数据
export interface TrainingData {
  id: number;
  customId?: number;
  staffId?: number;
  nums?: number;
  name: string;
  details?: string;
  times?: string;
  trainDate: string;
  startTime?: string;
  endTime?: string;
  grades: string;
  certif?: string;
  degrees?: string;
  remarks?: string;
  userId?: number;
  addTime?: string;
  editTime?: string;
  deleted?: number;
}

// 工作经历
export interface WorkExperience {
  id: number;
  customId?: number;
  staffId?: number;
  nums?: number;
  startDate: string;
  endDate: string;
  units: string;
  position: string;
  subors?: string;
  remarks: string;
}

// 项目经验
export interface ProjectExperience {
  id: number;
  customId?: number;
  staffId?: number;
  nums?: number;
  name: string;
  startDate: string;
  endDate: string;
  units: string;
  position: string;
  describe?: string;
  duties: string;
  grades?: string;
}

// 履历信息（包含工作经历和项目经验）
export interface ResumeData {
  jobXs: WorkExperience[];
  proje: ProjectExperience[];
}

// 简历模板
export interface Template {
  id: string;
  name: string;
  thumbnail?: string;
  style: 'modern' | 'professional' | 'creative' | 'minimal';
}

// API统一响应格式
export interface ApiResponse<T> {
  states: string;
  codes: string;
  msgs: T;
}

// API响应数据（培训接口）
export interface TrainingApiResponse {
  course: TrainingData[];
  grades: TrainingData[];
  certi: TrainingData[];
}

// API响应数据（履历接口）
export interface ResumeApiResponse {
  jobXs: WorkExperience[];
  proje: ProjectExperience[];
}

// 应用状态
export interface AppState {
  token: string | null;
  userInfo: UserBasicInfo | null;
  trainingData: TrainingData[];
  resumeData: ResumeData | null;
  selectedTemplate: string;
  templates: Template[];
  isLoading: boolean;
  error: string | null;
}

// JWT Payload
export interface JWTPayload {
  user_id: number;
  username: string;
  phone: string;
  institution_id: string;
  institution_name: string;
  role: string;
  permissions: string[];
  exp: number;
  iss: string;
}

// 简历内容结构（用于编辑和保存）
export interface ResumeContent {
  personal: {
    name: string;
    phone: string;
    email?: string;
    xueli?: string;
    major?: string;
    college?: string;
  };
  training: Array<{
    name: string;
    trainDate: string;
    grades: string;
    degrees?: string;
  }>;
  experience: Array<{
    units: string;
    position: string;
    startDate: string;
    endDate: string;
    remarks: string;
  }>;
  projects: Array<{
    name: string;
    position: string;
    startDate: string;
    endDate: string;
    duties: string;
    grades?: string;
  }>;
}

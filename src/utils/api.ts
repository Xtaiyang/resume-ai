import type {
  ApiResponse,
  UserBasicInfo,
  TrainingData,
  ResumeData,
  TrainingApiResponse,
  ResumeApiResponse,
  JWTPayload,
} from '@/types';

const BASE_URL = 'https://tytmp.com/lscdp/public/index.php/apis/Index/index/types';

// 构建API URL
export const buildApiUrl = (type: string, token: string): string => {
  return `${BASE_URL}/${type}/tokens/${token}`;
};

// 从URL中提取token
export const extractTokenFromUrl = (): string | null => {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  return params.get('token') || null;
};

// 解析JWT Token（不验证签名，仅解析payload）
export const parseJWT = (token: string): JWTPayload | null => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = parts[1];
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(decoded);
  } catch {
    return null;
  }
};

// 获取用户基本信息
export const fetchUserBasicInfo = async (token: string): Promise<UserBasicInfo> => {
  const url = buildApiUrl('resBasics', token);
  const response = await fetch(url);
  const data: ApiResponse<UserBasicInfo> = await response.json();

  if (data.states !== 'ok') {
    throw new Error('获取用户基本信息失败');
  }

  return data.msgs;
};

// 获取培训数据
export const fetchTrainingData = async (token: string): Promise<TrainingData[]> => {
  const url = buildApiUrl('resTraining', token);
  const response = await fetch(url);
  const data: ApiResponse<TrainingApiResponse> = await response.json();

  if (data.states !== 'ok') {
    throw new Error('获取培训数据失败');
  }

  // 合并course、grades、certi数据
  const allTraining: TrainingData[] = [
    ...(data.msgs.course || []),
    ...(data.msgs.grades || []),
    ...(data.msgs.certi || []),
  ];

  return allTraining;
};

// 获取履历信息
export const fetchResumeData = async (token: string): Promise<ResumeData> => {
  const url = buildApiUrl('resResume', token);
  const response = await fetch(url);
  const data: ApiResponse<ResumeApiResponse> = await response.json();

  if (data.states !== 'ok') {
    throw new Error('获取履历信息失败');
  }

  return {
    jobXs: data.msgs.jobXs || [],
    proje: data.msgs.proje || [],
  };
};

// 批量获取所有用户数据
export const fetchAllUserData = async (token: string) => {
  const [userInfo, training, resume] = await Promise.all([
    fetchUserBasicInfo(token),
    fetchTrainingData(token),
    fetchResumeData(token),
  ]);

  return { userInfo, training, resume };
};

'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/store/appStore';
import { fetchAllUserData, extractTokenFromUrl } from '@/utils/api';
import { demoUserInfo, demoTrainingData, demoResumeData } from '@/utils/demo-data';

const SESSION_TOKEN_KEY = 'resume_agent_token';

export const useApi = () => {
  const {
    token,
    setToken,
    setUserInfo,
    setTrainingData,
    setResumeData,
    setLoading,
    setError,
  } = useAppStore();

  const loadUserData = async () => {
    // 优先从 URL 提取 token，其次从 sessionStorage 获取
    let urlToken = extractTokenFromUrl();
    const sessionToken = typeof window !== 'undefined' ? sessionStorage.getItem(SESSION_TOKEN_KEY) : null;

    const currentToken = urlToken || (token || sessionToken);

    // 如果没有 token，使用示例数据（演示模式）
    if (!currentToken) {
      setUserInfo(demoUserInfo);
      setTrainingData(demoTrainingData);
      setResumeData(demoResumeData);
      setError(null);
      return;
    }

    // 如果 URL 有新 token，保存到 sessionStorage
    if (urlToken) {
      sessionStorage.setItem(SESSION_TOKEN_KEY, urlToken);
    }

    setToken(currentToken);
    setLoading(true);
    setError(null);

    try {
      const { userInfo, training, resume } = await fetchAllUserData(currentToken);
      setUserInfo(userInfo);
      setTrainingData(Array.isArray(training) ? training : []);
      setResumeData(resume);
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载数据失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, []);

  return { reload: loadUserData };
};

export const useToken = () => {
  return extractTokenFromUrl();
};

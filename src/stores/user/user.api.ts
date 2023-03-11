import setupAxios from '@/utils/axios';
import type { GoogleUserData, LoginData } from '@/types';

const axiosInstance = setupAxios();

export async function acceptPrivacyPolicy(id: string): Promise<void> {
  await axiosInstance.patch<void>(`/v1/user/${id}/acceptPrivacyPolicy`);
}
export async function acceptTermsAndConditions(id: string): Promise<void> {
  await axiosInstance.patch<void>(`/v1/user/${id}/acceptTermsAndConditions`);
}
export async function login(userData: GoogleUserData): Promise<LoginData> {
  const res = await axiosInstance.post<LoginData>('/v1/user/login', userData);
  return res.data;
}

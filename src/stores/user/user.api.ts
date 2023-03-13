import { setupAxios } from '@/utils';
import type { GoogleUserData, LoginData } from '@/types';

export const axiosInstance = setupAxios();

export async function acceptPrivacyPolicy(id: string): Promise<void> {
  await axiosInstance.patch<void>(`/v1/user/${id}/acceptPrivacyPolicy`);
}

export async function acceptTermsAndConditions(id: string): Promise<void> {
  await axiosInstance.patch<void>(`/v1/user/${id}/acceptTermsAndConditions`);
}

export async function deleteAccount(id: string): Promise<void> {
  await axiosInstance.delete<void>(`/v1/user/${id}`);
}

export async function login(userData: GoogleUserData): Promise<LoginData> {
  const res = await axiosInstance.post<LoginData>('/v1/user/login', userData);
  return res.data;
}

export async function setTheme({ id, theme }: { id: string; theme: string }): Promise<void> {
  await axiosInstance.patch<void>(`v1/user/${id}/theme`, { theme });
}

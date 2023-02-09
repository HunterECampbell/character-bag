import setupAxios from '@/utils/axios';
import type { LoginData } from '@/types';

const axiosInstance = setupAxios();

export async function acceptTermsAndConditionsAPI(uuid: string): Promise<void> {
  await axiosInstance.post<void>(`/v1/user/${uuid}/acceptTermsAndConditions`);
}
export async function agreeToDataCollectionAndStorageAPI(uuid: string): Promise<void> {
  await axiosInstance.post<void>(`/v1/user/${uuid}/agreeToDataCollectionAndStorage`);
}
export async function loginAPI(id: string): Promise<LoginData> {
  const res = await axiosInstance.get<LoginData>('/v1/user/login', {
    data: { id },
  });
  return res.data;
}

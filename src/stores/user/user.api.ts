import setupAxios from '@/utils/axios';
import type { UserData } from '@/types';

const axiosInstance = setupAxios();

export async function loginAPI(): Promise<UserData> {
  const res = await axiosInstance.post<UserData>('/v1/user/login');
  return res.data;
}

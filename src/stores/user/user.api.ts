import setupAxios from '@/utils/axios';
import type { Theme } from '@/types';

const axiosInstance = setupAxios();

export async function loginAPI(id: string): Promise<{ uuid: string; theme: Theme }> {
  const res = await axiosInstance.post<{ uuid: string; theme: Theme }>('/v1/user/login', {
    data: { id },
  });
  return res.data;
}

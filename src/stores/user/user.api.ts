import setupAxios from '@/utils/axios';

const axiosInstance = setupAxios();

export async function loginAPI(id: string): Promise<{ uuid: string }> {
  const res = await axiosInstance.post<{ uuid: string }>('/v1/user/login', { id });
  return res.data;
}

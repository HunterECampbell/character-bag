import setupAxios from '@/utils/axios';

const axiosInstance = setupAxios();

export async function createNewAPI(uuid: string): Promise<void> {
  const res = await axiosInstance.post<void>('/v1/character/new', { uuid });
  console.log('api', res);
}

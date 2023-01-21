import setupAxios from '@/utils/axios';

const axiosInstance = setupAxios();

export async function createNewAPI(userUUID: string, characterUUID: string): Promise<void> {
  await axiosInstance.post<void>('/v1/character/new', { userUUID, characterUUID });
}

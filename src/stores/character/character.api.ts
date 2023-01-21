import setupAxios from '@/utils/axios';
import type { BasicCharacter } from '@/types';

const axiosInstance = setupAxios();

export async function createNewAPI(userUUID: string, characterUUID: string): Promise<void> {
  await axiosInstance.post<void>('/v1/character/new', { userUUID, characterUUID });
}
export async function getAllCharactersAPI(userUUID: string): Promise<BasicCharacter[]> {
  const res = await axiosInstance.post<BasicCharacter[]>('/v1/characters', { userUUID });
  console.log('api', res.data);
  return res.data;
}

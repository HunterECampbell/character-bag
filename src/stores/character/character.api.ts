import setupAxios from '@/utils/axios';
import type { AbbreviatedCharacter, BasicCharacter, Character } from '@/types';

const axiosInstance = setupAxios();

export async function createNewAPI(userUUID: string, characterUUID: string): Promise<void> {
  await axiosInstance.post<void>('/v1/character/new', { userUUID, characterUUID });
}
export async function getAllCharactersAPI(userUUID: string): Promise<BasicCharacter[]> {
  // @ts-expect-error Must send { userUUID: string }, not RawAxiosRequestConfig<any>
  const res = await axiosInstance.get<BasicCharacter[]>('/v1/characters', { userUUID });
  // @ts-expect-error Must return BasicCharacter[], not T
  return res.data;
}
export async function getCharacterAPI(userUUID: string, characterUUID: string): Promise<Character> {
  // @ts-expect-error Must send { userUUID: string }, not RawAxiosRequestConfig<any>
  const res = await axiosInstance.get<Character>(`/v1/character/${characterUUID}`, { userUUID });
  // @ts-expect-error Must return Character, not T
  return res.data;
}
export async function reorderCharactersAPI(
  userUUID: string,
  abbreviatedCharacters: AbbreviatedCharacter[],
): Promise<void> {
  await axiosInstance.post<void>('/v1/characters/reorder', { userUUID, abbreviatedCharacters });
}

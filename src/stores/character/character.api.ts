import setupAxios from '@/utils/axios';
import type { AbbreviatedCharacter, BasicCharacter, Character } from '@/types';

const axiosInstance = setupAxios();

export async function createNewAPI(userUUID: string, characterUUID: string): Promise<void> {
  await axiosInstance.post<void>('/v1/character/new', { data: { userUUID, characterUUID } });
}
export async function deleteCharacterAPI(userUUID: string, characterUUID: string): Promise<void> {
  await axiosInstance.delete<void>(`/v1/character/${characterUUID}`, { data: { userUUID } });
}
export async function getAllCharactersAPI(userUUID: string): Promise<BasicCharacter[]> {
  const res = await axiosInstance.get<BasicCharacter[]>('/v1/characters', { data: { userUUID } });
  return res.data;
}
export async function getCharacterAPI(userUUID: string, characterUUID: string): Promise<Character> {
  const res = await axiosInstance.get<Character>(`/v1/character/${characterUUID}`, {
    data: { userUUID },
  });
  return res.data;
}
export async function reorderCharactersAPI(
  userUUID: string,
  abbreviatedCharacters: AbbreviatedCharacter[],
): Promise<void> {
  await axiosInstance.post<void>('/v1/characters/reorder', {
    data: { userUUID, abbreviatedCharacters },
  });
}
export async function saveCharacterAPI(userUUID: string, character: Character): Promise<void> {
  await axiosInstance.post<void>(`/v1/character/${character.uuid}`, {
    data: { userUUID, character },
  });
}

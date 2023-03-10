import setupAxios from '@/utils/axios';
import type { AbbreviatedCharacter, BasicCharacter, Character } from '@/types';

const axiosInstance = setupAxios();

export async function createNewAPI(userID: string, characterUUID: string): Promise<void> {
  await axiosInstance.post<void>('/v1/character/new', { data: { userID, characterUUID } });
}
export async function deleteCharacterAPI(userID: string, characterUUID: string): Promise<void> {
  await axiosInstance.delete<void>(`/v1/character/${characterUUID}`, { data: { userID } });
}
export async function getAllCharactersAPI(userID: string): Promise<BasicCharacter[]> {
  const res = await axiosInstance.get<BasicCharacter[]>('/v1/characters', { data: { userID } });
  return res.data;
}
export async function getCharacterAPI(userID: string, characterUUID: string): Promise<Character> {
  const res = await axiosInstance.get<Character>(`/v1/character/${characterUUID}`, {
    data: { userID },
  });
  return res.data;
}
export async function reorderCharactersAPI(
  userID: string,
  abbreviatedCharacters: AbbreviatedCharacter[],
): Promise<void> {
  await axiosInstance.put<void>('/v1/characters/reorder', {
    data: { userID, abbreviatedCharacters },
  });
}
export async function saveCharacterAPI(userID: string, character: Character): Promise<void> {
  await axiosInstance.put<void>(`/v1/character/${character.uuid}`, {
    data: { userID, character },
  });
}

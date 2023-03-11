import setupAxios from '@/utils/axios';
import type { AbbreviatedCharacter, BasicCharacter, Character } from '@/types';

const axiosInstance = setupAxios();

export async function createNewCharacter(userID: string): Promise<Character> {
  const res = await axiosInstance.post<Character>('/v1/character/new', { userID });
  return res.data;
}
export async function deleteCharacter(userID: string, characterUUID: string): Promise<void> {
  await axiosInstance.delete<void>(`/v1/character/${characterUUID}`, { data: { userID } });
}
export async function getAllCharacters(userID: string): Promise<BasicCharacter[]> {
  const res = await axiosInstance.get<BasicCharacter[]>(`/v1/characters/${userID}`);
  return res.data;
}
export async function getCharacter({
  userID,
  characterUUID,
}: {
  userID: string;
  characterUUID: string;
}): Promise<Character> {
  const res = await axiosInstance.get<Character>(`/v1/character/${userID}/${characterUUID}`);
  return res.data;
}
export async function reorderCharacters(
  userID: string,
  abbreviatedCharacters: AbbreviatedCharacter[],
): Promise<void> {
  await axiosInstance.put<void>('/v1/characters/reorder', {
    data: { userID, abbreviatedCharacters },
  });
}
export async function saveCharacter(userID: string, character: Character): Promise<void> {
  await axiosInstance.put<void>(`/v1/character/${character.characterUUID}`, {
    data: { userID, character },
  });
}

import setupAxios from '@/utils/axios';
import type { Spellbook } from '@/types';

const axiosInstance = setupAxios();

export async function createNewSpellbook(userID: string): Promise<Spellbook> {
  const res = await axiosInstance.post<Spellbook>('/v1/spellbook/new', { userID });
  return res.data;
}

export async function getSpellbook({ userID }: { userID: string }): Promise<Spellbook> {
  const res = await axiosInstance.get<Spellbook>(`/v1/spellbook//${userID}`);
  return res.data;
}

export async function saveSpellbook(spellbook: Spellbook): Promise<void> {
  await axiosInstance.put<void>('/v1/spellbook/', spellbook);
}

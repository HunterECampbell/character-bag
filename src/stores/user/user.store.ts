import { defineStore } from 'pinia';
import { SessionStorageOptions, ThemeOptions, type Theme, type UserData } from '@/types';

import { loginAPI } from './user.api';

export interface UserStoreState {
  _userData: UserData;
}
export const initialState: UserStoreState = {
  _userData: {
    email: '',
    given_name: '',
    picture: '',
    uuid: '',
    theme: ThemeOptions.Emerald,
  },
};

export const useUserStore = defineStore('user', {
  persist: {
    storage: sessionStorage,
  },

  state: (): UserStoreState => initialState,

  getters: {
    theme: (state: UserStoreState): Theme => {
      return state._userData.theme;
    },
    userData: (state: UserStoreState): UserData => {
      return state._userData;
    },
  },

  actions: {
    async login(id: string): Promise<string> {
      const res = await loginAPI(id);
      let retVal = '';

      if (res?.uuid && sessionStorage.getItem(SessionStorageOptions.JWT)) {
        retVal = res.uuid;
        sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');
      } else {
        sessionStorage.removeItem(SessionStorageOptions.JWT);
        sessionStorage.removeItem(SessionStorageOptions.LoggedIn);
      }

      return retVal;
    },
    setTheme(value: Theme) {
      this._userData.theme = value;
    },
    setUserData(payload: UserData) {
      this._userData = payload;
    },
  },
});

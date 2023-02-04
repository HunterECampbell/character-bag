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
    async login(id: string): Promise<{ uuid: string; theme: Theme }> {
      const res = await loginAPI(id);
      let retVal: { uuid: string; theme: Theme } = { uuid: '', theme: ThemeOptions.Emerald };

      if (res?.uuid && sessionStorage.getItem(SessionStorageOptions.JWT)) {
        retVal = { uuid: res.uuid, theme: res.theme };
        sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');
      } else {
        sessionStorage.removeItem(SessionStorageOptions.JWT);
        sessionStorage.removeItem(SessionStorageOptions.LoggedIn);
      }

      return retVal;
    },
    setTheme(value: Theme) {
      this._userData.theme = value;

      const themes = {
        garnet: '#a41c2a',
        ruby: '#db0237',
        emerald: '#41c241',
      };
      document.documentElement.style.setProperty('--primary', themes[value as keyof typeof themes]);
    },
    setUserData(payload: UserData) {
      this._userData = payload;
    },
  },
});

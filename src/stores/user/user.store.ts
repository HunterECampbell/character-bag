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
        ruby: '#db0237',
        garnet: '#a41c2a',

        carnelian: '#f28705',
        sunstone: '#f24405',

        amber: '#f2cb05',
        pyrite: '#d9ac59',

        emerald: '#41c241',
        jade: '#297334',

        celestite: '#97d8f6',
        sapphire: '#0b42ff',

        charoite: '#734ea6',
        amethyst: '#7b27e5',

        kunzite: '#efb4f0',
        rhodochrosite: '#d90467',

        diamond: '#f7f3fa',
        azeztulite: '#d9d9d9',

        bronzite: '#a97c5c',
        simbirsite: '#bf5b04',
      };
      document.documentElement.style.setProperty('--primary', themes[value as keyof typeof themes]);
    },
    setUserData(payload: UserData) {
      this._userData = payload;
      this.setTheme(this.userData.theme);
    },
  },
});

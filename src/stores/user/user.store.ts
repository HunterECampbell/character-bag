import { defineStore } from 'pinia';
import {
  SessionStorageOptions,
  ThemeOptions,
  type GoogleUserData,
  type LoginData,
  type Theme,
  type UserData,
} from '@/types';

import * as api from './user.api';

export interface UserStoreState {
  _userData: UserData;
}
export const initialState: UserStoreState = {
  _userData: {
    id: '',
    email: '',
    given_name: '',
    picture: '',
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
    async acceptPrivacyPolicy(): Promise<void> {
      await api.acceptPrivacyPolicy(this.userData.id);
    },

    async acceptTermsAndConditions(): Promise<void> {
      await api.acceptTermsAndConditions(this.userData.id);
    },

    async deleteAccount(): Promise<void> {
      await api.deleteAccount(this.userData.id);
    },

    async finishLogin(payload: LoginData): Promise<{ id: string; theme: Theme }> {
      let retVal: { id: string; theme: Theme } = { id: '', theme: ThemeOptions.Emerald };
      function clearJWTAndLoggedIn(): void {
        sessionStorage.removeItem(SessionStorageOptions.JWT);
        sessionStorage.removeItem(SessionStorageOptions.LoggedIn);
      }

      if (payload.hasAcceptedTermsAndConditions && payload.hasAcceptedPrivacyPolicy) {
        if (payload.id && sessionStorage.getItem(SessionStorageOptions.JWT)) {
          retVal = { id: payload.id, theme: payload.theme };
          sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');
        } else clearJWTAndLoggedIn();
      } else clearJWTAndLoggedIn();

      return retVal;
    },

    resetUserData(): void {
      this._userData = {
        id: '',
        email: '',
        given_name: '',
        picture: '',
        theme: ThemeOptions.Emerald,
      };
    },

    async setTheme({ theme, useAPI }: { theme: Theme; useAPI: boolean }): Promise<void> {
      this._userData.theme = theme;
      if (useAPI) await api.setTheme({ id: this.userData.id, theme });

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
      document.documentElement.style.setProperty('--primary', themes[theme as keyof typeof themes]);
    },

    async setUserData(payload: UserData): Promise<void> {
      this._userData = payload;
      await this.setTheme({ theme: this.userData.theme, useAPI: false });
    },

    async startLogin(userData: GoogleUserData): Promise<LoginData> {
      const res = await api.login(userData);
      return res;
    },
  },
});

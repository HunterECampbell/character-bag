import { defineStore } from 'pinia';
import { SessionStorageOptions, type UserData } from '@/types';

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
  },
};

export const useUserStore = defineStore('user', {
  persist: {
    storage: sessionStorage,
  },

  state: (): UserStoreState => initialState,

  getters: {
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
    setUserData(payload: UserData) {
      this._userData = payload;
    },
  },
});

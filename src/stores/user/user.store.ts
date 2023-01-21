import { defineStore } from 'pinia';
import type { UserData } from '@/types';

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
    userData: (state) => {
      return state._userData;
    },
  },

  actions: {
    async login(id: string): Promise<string> {
      const res = await loginAPI(id);
      let retVal = '';

      if (res?.uuid && sessionStorage.getItem('jwt')) {
        retVal = res.uuid;
        sessionStorage.setItem('loggedIn', 'true');
      } else {
        sessionStorage.removeItem('jwt');
        sessionStorage.removeItem('loggedIn');
      }

      return retVal;
    },
    setUserData(payload: UserData) {
      this._userData = payload;
    },
  },
});

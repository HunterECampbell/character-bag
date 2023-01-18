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
    id: '',
    picture: '',
  },
};

export const useUserStore = defineStore('user', {
  state: (): UserStoreState => initialState,

  getters: {
    userData: (state) => {
      return state._userData;
    },
  },

  actions: {
    async login() {
      const res = await loginAPI();
      this.setUserData(res);

      if (this.userData.id && sessionStorage.getItem('jwt'))
        sessionStorage.setItem('loggedIn', 'true');
      else {
        sessionStorage.removeItem('jwt');
        sessionStorage.removeItem('loggedIn');
      }
    },
    setUserData(payload: UserData) {
      this._userData = payload;
    },
  },
});

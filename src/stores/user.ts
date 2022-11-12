import { defineStore } from 'pinia';
import axios from 'axios';

import type { UserData } from '@/global-types';

export const useUserStore = defineStore('user', {
  state: () => {
    return {
      userData: {} as UserData,
    };
  },

  getters: {
    isSignedInGetter: (state): boolean => Object.entries(state.userData).length > 0,
    usernameGetter: (state): string => state.userData.username,
  },

  actions: {
    setUserData(payload: UserData): void {
      this.userData = payload;
    },
    async submitUser(payload: { username: string; email: string }): Promise<string> {
      try {
        const response = await axios.post(`/v1/users/submitUser`, payload); // TODO rename to user instead of users
        return response.data.uuid;
      } catch (err) {
        return `Error Submitting User. ${err}`;
      }
    },
  },
});

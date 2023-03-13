import { defineStore } from 'pinia';

import * as api from './email.api';

export const useEmailStore = defineStore('email', {
  persist: {
    storage: sessionStorage,
  },

  actions: {
    async contactUs({ email, message }: { email: string; message: string }): Promise<boolean> {
      try {
        await api.contactUs({ email, message });
        return true;
      } catch (err) {
        return false;
      }
    },
  },
});

import { defineStore } from 'pinia';

import { contactUsAPI } from './email.api';

export const useEmailStore = defineStore('email', {
  persist: {
    storage: sessionStorage,
  },

  actions: {
    async contactUs({ email, message }: { email: string; message: string }): Promise<boolean> {
      try {
        await contactUsAPI({ email, message });
        return true;
      } catch (err) {
        return false;
      }
    },
  },
});

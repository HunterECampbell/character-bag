import { defineStore } from 'pinia';

interface GeneralStoreState {
  _loading: boolean;
  _loadingMessage: string;
}

export const useGeneralStore = defineStore('general', {
  state: (): GeneralStoreState => ({
    _loading: false,
    _loadingMessage: '',
  }),

  getters: {
    loading: (state) => {
      return state._loading;
    },
    loadingMessage: (state) => {
      return state._loadingMessage;
    },
  },

  actions: {
    setLoading(value: boolean, message?: string) {
      this._loading = value;
      this._loadingMessage = message || '';
      console.log('message', this._loadingMessage);
    },
  },
});

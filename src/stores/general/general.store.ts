import { defineStore } from 'pinia';

type AlertType = 'error' | 'success';

interface GeneralStoreState {
  _alertMessage: string;
  _alertType: AlertType;
  _loading: boolean;
  _loadingMessage: string;
  _showAlert: boolean;
}

export const useGeneralStore = defineStore('general', {
  state: (): GeneralStoreState => ({
    _alertMessage: 'There was a problem opening your Characer Bag.',
    _alertType: 'success',
    _loading: false,
    _loadingMessage: '',
    _showAlert: true,
  }),

  getters: {
    alertMessage: (state) => {
      return state._alertMessage;
    },
    alertType: (state) => {
      return state._alertType;
    },
    loading: (state) => {
      return state._loading;
    },
    loadingMessage: (state) => {
      return state._loadingMessage;
    },
    showAlert: (state) => {
      return state._showAlert;
    },
  },

  actions: {
    setLoading(value: boolean, message?: string) {
      this._loading = value;
      this._loadingMessage = message || '';
      console.log('message', this._loadingMessage);
    },
    showAlertModal(type: AlertType, message: string) {
      this._alertType = type;
      this._alertMessage = message;
      this._showAlert = true;

      setTimeout(() => {
        this._showAlert = false;
        this._alertMessage = '';
      }, 7000);
    },
  },
});

import { defineStore } from 'pinia';

type AlertType = 'error' | 'success';

export interface GeneralStoreState {
  _alertMessage: string;
  _alertType: AlertType;
  _loading: boolean;
  _loadingMessage: string;
  _showAlert: boolean;
}
export const initialState: GeneralStoreState = {
  _alertMessage: '',
  _alertType: 'success',
  _loading: false,
  _loadingMessage: '',
  _showAlert: false,
};

export const useGeneralStore = defineStore('general', {
  state: (): GeneralStoreState => initialState,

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
    hideAlertModal(): void {
      this._showAlert = false;

      setTimeout((): void => {
        this._alertMessage = '';
      }, 1000);
    },
    setLoading(value: boolean, message?: string): void {
      this._loading = value;
      this._loadingMessage = message || '';
    },
    showAlertModal(type: AlertType, message: string): void {
      this._alertType = type;
      this._alertMessage = message;
      this._showAlert = true;

      setTimeout((): void => {
        this.hideAlertModal();
      }, 7000);
    },
  },
});

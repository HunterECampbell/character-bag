import { createTestingPinia } from '@pinia/testing';

import { initialState, useGeneralStore } from '@/stores/general/general.store';
import type { GeneralStoreState } from '@/stores/general/general.store';
import { AlertTypeOptions } from '@/types';

describe('stores/general/general.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
    vi.useFakeTimers();
  });

  describe('#state', () => {
    it('Initializes General Store with initialState', () => {
      const store = useGeneralStore();
      const state = store.$state;
      const expectedInitialState: GeneralStoreState = {
        _alertMessage: '',
        _alertType: AlertTypeOptions.Success,
        _loading: false,
        _loadingMessage: '',
        _showAlert: false,
      };

      expect(state).toEqual(expectedInitialState);
    });
  });

  describe('#getters', () => {
    describe('#alertMessage', () => {
      it("Returns state's #_alertMessage", () => {
        const store = useGeneralStore();
        expect(store.alertMessage).toBe(store.$state._alertMessage);
      });
    });

    describe('#alertType', () => {
      it("Returns state's #_alertType", () => {
        const store = useGeneralStore();
        expect(store.alertType).toBe(store.$state._alertType);
      });
    });

    describe('#loading', () => {
      it("Returns state's #_loading", () => {
        const store = useGeneralStore();
        expect(store.loading).toBe(store.$state._loading);
      });
    });

    describe('#loadingMessage', () => {
      it("Returns state's #_loadingMessage", () => {
        const store = useGeneralStore();
        expect(store.loadingMessage).toBe(store.$state._loadingMessage);
      });
    });

    describe('#showAlert', () => {
      it("Returns state's #_showAlert", () => {
        const store = useGeneralStore();
        expect(store.showAlert).toBe(store.$state._showAlert);
      });
    });
  });

  describe('#actions', () => {
    describe('#hideAlertModal', () => {
      it('Sets #_showAlert to false', () => {
        const store = useGeneralStore();
        const state = store.$state;
        state._showAlert = true;

        store.hideAlertModal();
        expect(state._showAlert).toBe(false);
      });

      it('Clears #_alertMessage after 1 second', () => {
        const store = useGeneralStore();
        const state = store.$state;
        state._alertMessage = 'test';

        store.hideAlertModal();
        vi.advanceTimersByTime(1000);
        expect(state._alertMessage).toBe('');
      });
    });

    describe('#setLoading', () => {
      it('Sets #_loading and #_loadingMessage with parameters', () => {
        const store = useGeneralStore();
        const state = store.$state;
        state._loading = false;
        state._loadingMessage = '';

        const message = 'test';

        store.setLoading({ value: true, message });
        expect(state._loading).toBe(true);
        expect(state._loadingMessage).toBe(message);

        store.setLoading({ value: false, message: '' });
        expect(state._loading).toBe(false);
        expect(state._loadingMessage).toBe('');
      });

      it('Defaults to empty #_loadingMessage', () => {
        const store = useGeneralStore();
        const state = store.$state;
        state._loading = false;
        state._loadingMessage = 'test';

        store.setLoading({ value: true });
        expect(state._loadingMessage).toBe('');
      });
    });

    describe('#showAlertModal', () => {
      it('Automatically sets #_showAlert to true', () => {
        const store = useGeneralStore();
        const state = store.$state;
        state._showAlert = false;

        store.showAlertModal({ type: AlertTypeOptions.Success, message: '' });
        expect(state._showAlert).toBe(true);
      });

      it('Sets #_showAlert to false after 7 seconds', () => {
        const store = useGeneralStore();
        const state = store.$state;

        store.showAlertModal({ type: AlertTypeOptions.Success, message: '' });
        vi.advanceTimersByTime(7000);
        expect(state._showAlert).toBe(false);
      });

      it('Sets #_alertType and #_alertMessage with parameters', () => {
        const store = useGeneralStore();
        const state = store.$state;
        state._alertType = AlertTypeOptions.Success;
        state._alertMessage = '';

        const successMessage = 'Success Alert message';
        const errorMessage = 'Error Alert message';

        store.showAlertModal({ type: AlertTypeOptions.Error, message: errorMessage });
        expect(state._alertType).toBe(AlertTypeOptions.Error);
        expect(state._alertMessage).toBe(errorMessage);

        vi.advanceTimersByTime(7000);
        store.showAlertModal({ type: AlertTypeOptions.Success, message: successMessage });
        expect(state._alertType).toBe(AlertTypeOptions.Success);
        expect(state._alertMessage).toBe(successMessage);
      });

      it('Can hide the alert before 7 seconds by calling #hideAlert()', () => {
        const store = useGeneralStore();
        const state = store.$state;

        store.showAlertModal({ type: AlertTypeOptions.Success, message: '' });
        store.hideAlertModal();
        expect(state._showAlert).toBe(false);
      });
    });
  });
});

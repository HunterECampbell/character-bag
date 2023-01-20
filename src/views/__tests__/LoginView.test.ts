import { mount } from '@vue/test-utils';
import router from '@/router';
import { createTestingPinia } from '@pinia/testing';

import { initialState, useGeneralStore } from '@/stores/general/general.store';
import LoginView from '@/views/LoginView.vue';

describe('views/LoginView', () => {
  // Must use "any" for the wrapper to not throw errors when using component functions.
  // eslint-disable-next-line
  let wrapper: any;

  beforeEach(() => {
    wrapper = mount(LoginView, {
      global: {
        plugins: [createTestingPinia({ initialState })],
      },
      router,
      stubs: { 'google-sign-in-button': true },
    });
  });

  describe('#loginFailed', () => {
    it('Console errors that login failed', () => {
      const spy = vi.spyOn(console, 'error').mockImplementation(() => 'Google Login Failed');
      wrapper.vm.loginFailed();
      expect(spy).toHaveBeenCalledWith('Google Login Failed');
    });

    // it('Sets loading to false', () => {});

    // it('Shows alert errors', () => {});
  });

  // describe('#loginSucceeded', () => {});
});

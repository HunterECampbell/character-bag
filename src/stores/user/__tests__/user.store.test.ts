import { createTestingPinia } from '@pinia/testing';

import * as api from '../user.api';
import * as mock from '../__mocks__/mocks';
import { initialState, useUserStore } from '@/stores/user/user.store';
import type { UserStoreState } from '@/stores/user/user.store';
import { SessionStorageOptions, ThemeOptions, type UserData, type GoogleUserData } from '@/types';
import { sessionStorageMock } from '@/utils';

Object.defineProperty(window, 'sessionStorage', {
  value: sessionStorageMock,
});

vi.mock('../user.api', () => {
  return {
    acceptPrivacyPolicy: vi.fn(),
    acceptTermsAndConditions: vi.fn(),
    deleteAccount: vi.fn(),
    login: vi.fn(),
    setTheme: vi.fn(),
  };
});

describe('stores/user/user.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
    window.sessionStorage.clear();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  describe('#state', () => {
    it('Initializes User Store with #initialState', () => {
      const store = useUserStore();
      const state = store.$state;
      const expectedInitialState: UserStoreState = {
        _userData: {
          id: '',
          email: '',
          given_name: '',
          picture: '',
          theme: ThemeOptions.Emerald,
        },
      };

      expect(state).toEqual(expectedInitialState);
    });
  });

  describe('#getters', () => {
    describe('#theme', () => {
      it("Returns state's #_userData.theme", () => {
        const store = useUserStore();

        expect(store.theme).toBe(store.$state._userData.theme);
      });
    });

    describe('#userData', () => {
      it("Returns state's #_userData", () => {
        const store = useUserStore();

        expect(store.userData).toBe(store.$state._userData);
      });
    });
  });

  describe('#actions', () => {
    describe('#acceptTermsAndConditions', () => {
      it('Calls the #api.acceptTermsAndConditions', async () => {
        vi.mocked(api.acceptTermsAndConditions);
        const store = useUserStore();
        store.$state._userData.id = mock.userID;

        await store.acceptTermsAndConditions();

        expect(api.acceptTermsAndConditions).toHaveBeenCalledOnce();
        expect(api.acceptTermsAndConditions).toHaveBeenCalledWith(store.$state._userData.id);
      });
    });

    describe('#acceptPrivacyPolicy', () => {
      it('Calls the #api.acceptPrivacyPolicy', async () => {
        vi.mocked(api.acceptPrivacyPolicy);
        const store = useUserStore();
        store.$state._userData.id = mock.userID;

        await store.acceptPrivacyPolicy();

        expect(api.acceptPrivacyPolicy).toHaveBeenCalledOnce();
        expect(api.acceptPrivacyPolicy).toHaveBeenCalledWith(store.$state._userData.id);
      });
    });

    describe('#deleteAccount', () => {
      it('Calls the #api.deleteAccount', async () => {
        vi.mocked(api.deleteAccount);
        const store = useUserStore();
        store.$state._userData.id = mock.userID;

        await store.deleteAccount();

        expect(api.deleteAccount).toHaveBeenCalledOnce();
        expect(api.deleteAccount).toHaveBeenCalledWith(store.$state._userData.id);
      });
    });

    describe('#finishLogin', () => {
      const emptyRetData = { id: '', theme: ThemeOptions.Emerald };

      it('Returns empty data if they have not agreed to the terms and conditions and data collection', async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, mock.jwt);

        const ret = await store.finishLogin(mock.originalLoginData);

        expect(ret).toEqual(emptyRetData);
      });

      it('Returns empty data if they have only agreed to the terms and conditions', async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, mock.jwt);

        const ret = await store.finishLogin({
          ...mock.originalLoginData,
          hasAcceptedTermsAndConditions: true,
        });

        expect(ret).toEqual(emptyRetData);
      });

      it('Returns empty data if they have only agreed to data collection', async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, mock.jwt);

        const ret = await store.finishLogin({
          ...mock.originalLoginData,
          hasAcceptedPrivacyPolicy: true,
        });

        expect(ret).toEqual(emptyRetData);
      });

      it("Clears sessionStorage's #loggedIn and #JWT if they have not agreed to the terms and conditions and data collection", async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, mock.jwt);
        window.sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');

        await store.finishLogin(mock.originalLoginData);

        expect(window.sessionStorage.getItem(SessionStorageOptions.JWT)).toBeNull();
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();
      });

      it("Sets sessionStorage's #loggedIn to 'true' if there is a jwt and userID", async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, mock.jwt);
        const loginData = mock.originalLoginData;
        loginData.id = mock.userID;

        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();

        await store.finishLogin({
          ...loginData,
          hasAcceptedPrivacyPolicy: true,
          hasAcceptedTermsAndConditions: true,
        });

        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBe('true');
      });

      it("Clears sessionStorage's #loggedIn and #JWT if there is no jwt or no userID", async () => {
        vi.mocked(api.login).mockResolvedValue(mock.originalLoginData);
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');

        await store.finishLogin(mock.originalLoginData);

        expect(window.sessionStorage.getItem(SessionStorageOptions.JWT)).toBeNull();
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();

        window.sessionStorage.setItem(SessionStorageOptions.JWT, mock.jwt);
        window.sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');

        await store.finishLogin({ ...mock.originalLoginData, id: '' });

        expect(window.sessionStorage.getItem(SessionStorageOptions.JWT)).toBeNull();
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();
      });
    });

    describe('#resetUserData', () => {
      it('Sets #_userData back to the original state', () => {
        const store = useUserStore();
        const state = store.$state;
        const originalUserData = {
          id: '',
          email: '',
          given_name: '',
          picture: '',
          theme: ThemeOptions.Emerald,
        };
        state._userData = {
          id: 'test',
          email: 'test@test.com',
          given_name: 'test',
          picture: 'test',
          theme: ThemeOptions.Emerald,
        };

        store.resetUserData();

        expect(state._userData).toEqual(originalUserData);
      });
    });

    describe('#setTheme', () => {
      it('Sets #_userData.theme', async () => {
        const store = useUserStore();
        const state = store.$state;
        const newTheme = ThemeOptions.Amber;

        await store.setTheme({ theme: newTheme, useAPI: false });

        expect(state._userData.theme).toEqual(newTheme);
      });

      it('Calls #api.setTheme with correct params', async () => {
        vi.mocked(api.setTheme);
        const store = useUserStore();
        const state = store.$state;
        state._userData.id = mock.userID;
        const newTheme = ThemeOptions.Amber;

        await store.setTheme({ theme: newTheme, useAPI: true });

        expect(api.setTheme).toHaveBeenCalledOnce();
        expect(api.setTheme).toHaveBeenCalledWith({ id: state._userData.id, theme: newTheme });
      });

      it('Does not call #api.setTheme if useAPI is false', async () => {
        vi.mocked(api.setTheme);
        const store = useUserStore();
        const newTheme = ThemeOptions.Amber;

        await store.setTheme({ theme: newTheme, useAPI: false });

        expect(api.setTheme).not.toHaveBeenCalled();
      });

      it('Sets document style property', async () => {
        const store = useUserStore();
        const spy = vi.spyOn(document.documentElement.style, 'setProperty');
        const amberColor = '#f2cb05';

        await store.setTheme({ theme: ThemeOptions.Amber, useAPI: false });

        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith('--primary', amberColor);
        expect(
          window.getComputedStyle(document.documentElement).getPropertyValue('--primary'),
        ).toBe(amberColor);
      });
    });

    describe('#setUserData', () => {
      const userData: UserData = {
        id: '123',
        email: 'test@test.com',
        given_name: 'test here',
        picture: 'test',
        theme: ThemeOptions.Emerald,
      };

      it('Sets #_userData', async () => {
        const store = useUserStore();
        const state = store.$state;

        await store.setUserData(userData);

        expect(state._userData).toEqual(userData);
      });

      it('Calls #setTheme', async () => {
        const store = useUserStore();
        const spy = vi.spyOn(store, 'setTheme');

        await store.setUserData(userData);

        expect(spy).toHaveBeenCalled();
      });
    });

    describe('#startLogin', () => {
      const googleUser: GoogleUserData = {
        id: mock.userID,
        email: 'test@test.com',
        given_name: 'test',
        picture: 'test',
      };

      it('Calls the #api.login', async () => {
        vi.mocked(api.login);
        const store = useUserStore();

        await store.startLogin(googleUser);

        expect(api.login).toHaveBeenCalledOnce();
        expect(api.login).toHaveBeenCalledWith(googleUser);
      });

      it('Returns login data', async () => {
        vi.mocked(api.login).mockResolvedValue(mock.originalLoginData);
        const store = useUserStore();

        await store.startLogin(googleUser);

        expect(store.startLogin).toHaveReturnedWith(mock.originalLoginData);
      });
    });
  });
});

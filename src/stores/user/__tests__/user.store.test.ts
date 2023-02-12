import { createTestingPinia } from '@pinia/testing';

import { initialState, useUserStore } from '@/stores/user/user.store';
import type { UserStoreState } from '@/stores/user/user.store';
import { server } from '@/mocks/handlers-server';
import { type LoginData, SessionStorageOptions, ThemeOptions, type UserData } from '@/types';
import { sessionStorageMock } from '@/utils';
import { v4 as uuidv4 } from 'uuid';

Object.defineProperty(window, 'sessionStorage', {
  value: sessionStorageMock,
});

const id = 'qwer';
const jwt = 'asdf';
const originalLoginData: LoginData = {
  uuid: uuidv4(),
  theme: ThemeOptions.Emerald,
  hasAcceptedPrivacyPolicy: false,
  hasAcceptedTermsAndConditions: false,
};
const userUUID = 'abc';

describe('stores/user/user.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
    window.sessionStorage.clear();
  });
  afterEach(() => server.resetHandlers());
  beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
  afterAll(() => server.close());

  describe('#state', () => {
    it('Initializes User Store with #initialState', () => {
      const store = useUserStore();
      const state = store.$state;
      const expectedInitialState: UserStoreState = {
        _userData: {
          email: '',
          given_name: '',
          picture: '',
          uuid: '',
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
      it('Calls the #acceptTermsAndConditionsAPI', async () => {
        const store = useUserStore();
        const api = await import('@/stores/user/user.api');
        const spy = vi.spyOn(api, 'acceptTermsAndConditionsAPI');
        store.$state._userData.uuid = userUUID;

        await store.acceptTermsAndConditions(store.$state._userData.uuid);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(userUUID);
      });
    });

    describe('#acceptPrivacyPolicy', () => {
      it('Calls the #acceptPrivacyPolicyAPI', async () => {
        const store = useUserStore();
        const api = await import('@/stores/user/user.api');
        const spy = vi.spyOn(api, 'acceptPrivacyPolicyAPI');
        store.$state._userData.uuid = userUUID;

        await store.acceptPrivacyPolicy(store.$state._userData.uuid);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(userUUID);
      });
    });

    describe('#finishLogin', () => {
      const emptyRetData = { uuid: '', theme: ThemeOptions.Emerald };

      it('Returns empty data if they have not agreed to the terms and conditions and data collection', async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, jwt);

        const ret = await store.finishLogin(originalLoginData);
        expect(ret).toEqual(emptyRetData);
      });

      it('Returns empty data if they have only agreed to the terms and conditions', async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, jwt);

        const ret = await store.finishLogin({
          ...originalLoginData,
          hasAcceptedTermsAndConditions: true,
        });
        expect(ret).toEqual(emptyRetData);
      });

      it('Returns empty data if they have only agreed to data collection', async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, jwt);

        const ret = await store.finishLogin({
          ...originalLoginData,
          hasAcceptedPrivacyPolicy: true,
        });
        expect(ret).toEqual(emptyRetData);
      });

      it("Clears sessionStorage's #loggedIn and #JWT if they have not agreed to the terms and conditions and data collection", async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, jwt);
        window.sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');

        await store.finishLogin(originalLoginData);
        expect(window.sessionStorage.getItem(SessionStorageOptions.JWT)).toBeNull();
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();
      });

      it("Sets sessionStorage's #loggedIn to 'true' if there is a jwt and user UUID", async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, jwt);

        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();

        await store.finishLogin({
          ...originalLoginData,
          hasAcceptedPrivacyPolicy: true,
          hasAcceptedTermsAndConditions: true,
        });
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBe('true');
      });

      it("Clears sessionStorage's #loggedIn and #JWT if there is no jwt or no user UUID", async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');

        await store.finishLogin(originalLoginData);
        expect(window.sessionStorage.getItem(SessionStorageOptions.JWT)).toBeNull();
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();

        window.sessionStorage.setItem(SessionStorageOptions.JWT, jwt);
        window.sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');
        const api = await import('@/stores/user/user.api');
        vi.spyOn(api, 'loginAPI').mockReturnValue({} as Promise<LoginData>);

        await store.finishLogin({ ...originalLoginData, uuid: '' });
        expect(window.sessionStorage.getItem(SessionStorageOptions.JWT)).toBeNull();
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();
      });
    });

    describe('#resetUserData', () => {
      it('Sets #_userData back to the original state', () => {
        const store = useUserStore();
        const state = store.$state;
        const originalUserData = state._userData;
        originalUserData.uuid = '';
        state._userData = {
          email: 'test@test.com',
          given_name: 'test',
          picture: 'test',
          uuid: 'test',
          theme: ThemeOptions.Emerald,
        };

        store.resetUserData();
        expect(state._userData).toEqual(originalUserData);
      });
    });

    describe('#setTheme', () => {
      it('Sets #_userData.theme', () => {
        const store = useUserStore();
        const state = store.$state;
        const newTheme = ThemeOptions.Amber;

        store.setTheme(newTheme);
        expect(state._userData.theme).toEqual(newTheme);
      });

      it('Sets document style property', () => {
        const store = useUserStore();
        const spy = vi.spyOn(document.documentElement.style, 'setProperty');
        const amberColor = '#f2cb05';

        store.setTheme(ThemeOptions.Amber);

        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith('--primary', amberColor);
        expect(
          window.getComputedStyle(document.documentElement).getPropertyValue('--primary'),
        ).toBe(amberColor);
      });
    });

    describe('#setUserData', () => {
      const userData: UserData = {
        email: 'test@test.com',
        given_name: 'test here',
        uuid: 'abc',
        picture: 'test',
        theme: ThemeOptions.Emerald,
      };

      it('Sets #_userData', () => {
        const store = useUserStore();
        const state = store.$state;

        store.setUserData(userData);
        expect(state._userData).toEqual(userData);
      });

      it('Calls #setTheme', () => {
        const store = useUserStore();
        const spy = vi.spyOn(store, 'setTheme');

        store.setUserData(userData);
        expect(spy).toHaveBeenCalled();
      });
    });

    describe('#startLogin', () => {
      it('Calls the #loginAPI', async () => {
        const store = useUserStore();
        const api = await import('@/stores/user/user.api');
        const spy = vi.spyOn(api, 'loginAPI');

        await store.startLogin(id);
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith(id);
      });

      it('Returns login data', async () => {
        const store = useUserStore();
        const api = await import('@/stores/user/user.api');
        vi.spyOn(api, 'loginAPI').mockResolvedValue(originalLoginData);

        await store.startLogin(id);
        expect(store.startLogin).toHaveReturnedWith(originalLoginData);
      });
    });
  });
});

import { createTestingPinia } from '@pinia/testing';

import { initialState, useUserStore } from '@/stores/user/user.store';
import type { UserStoreState } from '@/stores/user/user.store';
import { server } from '@/mocks/handlers-server';
import { sessionStorageMock } from '@/utils';
import { SessionStorageOptions, ThemeOptions, type UserData } from '@/types';

Object.defineProperty(window, 'sessionStorage', {
  value: sessionStorageMock,
});

const jwt = 'asdf';
const id = 'qwer';

describe('stores/user/user.store', () => {
  beforeEach(() => {
    createTestingPinia({ initialState, stubActions: false });
    window.sessionStorage.clear();
  });
  afterEach(() => server.resetHandlers());
  beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
  afterAll(() => server.close());

  describe('#state', () => {
    it('Initializes User Store with initialState', () => {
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
    }),
      describe('#userData', () => {
        it("Returns state's #_userData", () => {
          const store = useUserStore();
          expect(store.userData).toBe(store.$state._userData);
        });
      });
  });

  describe('#actions', () => {
    describe('#login', () => {
      it('Calls the #loginAPI', async () => {
        const store = useUserStore();
        const api = await import('@/stores/user/user.api');
        const spy = vi.spyOn(api, 'loginAPI');

        await store.login(id);
        expect(spy).toHaveBeenCalled();
      });

      it("Sets sessionStorage's #loggedIn to 'true' if there is a jwt and user UUID", async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.JWT, jwt);

        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();

        await store.login(id);
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBe('true');
      });

      it("Clears sessionStorage's #loggedIn if there is no jwt or no user UUID", async () => {
        const store = useUserStore();
        window.sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');

        await store.login(id);
        expect(window.sessionStorage.getItem(SessionStorageOptions.JWT)).toBeNull();
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();

        window.sessionStorage.setItem(SessionStorageOptions.JWT, jwt);
        window.sessionStorage.setItem(SessionStorageOptions.LoggedIn, 'true');
        const api = await import('@/stores/user/user.api');
        vi.spyOn(api, 'loginAPI').mockReturnValue({} as Promise<UserData>);

        await store.login(id);
        expect(window.sessionStorage.getItem(SessionStorageOptions.JWT)).toBeNull();
        expect(window.sessionStorage.getItem(SessionStorageOptions.LoggedIn)).toBeNull();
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
  });
});

import { createTestingPinia } from '@pinia/testing';

import { useEmailStore } from '@/stores/email/email.store';
import { server } from '@/mocks/handlers-server';

describe('stores/email/email.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });
  afterEach(() => server.resetHandlers());
  beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
  afterAll(() => server.close());

  describe('#actions', () => {
    describe('#contactUs', () => {
      it('Calls the #contactUsAPI', async () => {
        const store = useEmailStore();
        const api = await import('@/stores/email/email.api');
        const spy = vi.spyOn(api, 'contactUsAPI');
        const email = 'test@test.com';
        const message = 'test';

        await store.contactUs({ email, message });
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith({ email, message });
      });

      it('Returns a boolean on sending the email', async () => {
        const store = useEmailStore();
        const api = await import('@/stores/email/email.api');
        vi.spyOn(api, 'contactUsAPI').mockResolvedValue({ emailSucceeded: true });
        const email = 'test@test.com';
        const message = 'test';

        await store.contactUs({ email, message });
        expect(store.contactUs).toHaveReturnedWith(true);

        vi.spyOn(api, 'contactUsAPI').mockResolvedValue({ emailSucceeded: false });

        await store.contactUs({ email, message });
        expect(store.contactUs).toHaveReturnedWith(false);
      });
    });
  });
});

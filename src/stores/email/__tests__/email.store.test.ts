import { createTestingPinia } from '@pinia/testing';

import { useEmailStore } from '@/stores/email/email.store';

import * as api from '../email.api';

vi.mock('../email.api', () => {
  return {
    contactUs: vi.fn(),
  };
});

describe('stores/email/email.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  afterAll(() => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  describe('#actions', () => {
    describe('#contactUs', () => {
      it('Calls the #api.contactUs', async () => {
        vi.mocked(api.contactUs);
        const store = useEmailStore();
        const email = 'test@test.com';
        const message = 'test';

        await store.contactUs({ email, message });

        expect(api.contactUs).toHaveBeenCalled();
        expect(api.contactUs).toHaveBeenCalledWith({ email, message });
      });

      it('Returns a boolean on sending the email', async () => {
        const mockError = new Error('Test Error');
        vi.mocked(api.contactUs).mockResolvedValueOnce({ emailSucceeded: true });
        vi.mocked(api.contactUs).mockRejectedValueOnce(mockError);
        const store = useEmailStore();
        const email = 'test@test.com';
        const message = 'test';

        await store.contactUs({ email, message });

        expect(store.contactUs).toHaveReturnedWith(true);

        await store.contactUs({ email, message });

        expect(store.contactUs).toHaveReturnedWith(false);
      });
    });
  });
});

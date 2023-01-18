import { mount, VueWrapper } from '@vue/test-utils';
import { createTestingPinia } from '@pinia/testing';

import { initialState, useGeneralStore } from '@/stores/general/general.store';
import MyAlert from '@/components/my-components/MyAlert.vue';
// import { beforeEach, describe } from 'node:test';

describe('components/my-components/MyAlert', () => {
  let wrapper: VueWrapper;

  beforeEach(() => {
    wrapper = mount(MyAlert, {
      global: {
        plugins: [createTestingPinia({ initialState })],
      },
    });
  });

  it('Closes alert when close button is clicked', async () => {
    const store = useGeneralStore();

    wrapper.find('[data-testid="alert-close-btn"]').trigger('click');
    expect(store.hideAlertModal).toHaveBeenCalled();
  });
});

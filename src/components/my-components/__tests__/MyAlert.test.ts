import { mount, VueWrapper } from '@vue/test-utils';
import { setActivePinia, createPinia } from 'pinia';

import { useGeneralStore } from '@/stores/general/general.store';
import MyAlert from '../MyAlert.vue';
import { beforeEach, describe } from 'node:test';

describe('components/my-components/MyAlert', () => {
  let wrapper: VueWrapper;

  beforeEach(() => {
    wrapper = mount(MyAlert, {});
    setActivePinia(createPinia());
  });

  describe('Success Alert', () => {
    it('Shows correct alert icon, title, and message', async () => {
      const store = useGeneralStore();
      const successMessage = 'This is my success message.';

      expect(2).toBe(2);
      expect(wrapper.find('[data-testid="success-alert"]').exists()).toBeFalsy();

      store.showAlertModal('success', successMessage);
      await wrapper.vm.$nextTick();

      expect(wrapper.find('[data-testid="success-alert"]').exists()).toBeTruthy();
    });
  });
});

import { shallowMount, createLocalVue } from '@vue/test-utils';

import Loader from '@/components/general/Loader.vue';

const localVue = createLocalVue();

describe('Loader Component', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(Loader, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      propsData: {
        isLoading: false,
      },
      stubs: ['BagLogoIcon'],
    });
  });

  it('Snapshot - Not Loading', () => {
    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Is Loading', async () => {
    await wrapper.setProps({ isLoading: true });
    expect(wrapper.vm.isLoading).toBe(true);
    expect(wrapper).toMatchSnapshot();
  });

  it("Loader Text - Default is 'Loading...'", async () => {
    await wrapper.setProps({ isLoading: true });
    expect(wrapper.vm.isLoading).toBe(true);
    expect(wrapper.find('.loading-text').text()).toBe('loading.default');
  });

  it('Loader Text - Matches Prop Value', async () => {
    await Promise.all([
      wrapper.setProps({ isLoading: true }),
      wrapper.setProps({ loadingText: 'Unit Test' }),
    ]);
    expect(wrapper.vm.isLoading).toBe(true);
    expect(wrapper.find('.loading-text').text()).toBe('Unit Test');
  });
});

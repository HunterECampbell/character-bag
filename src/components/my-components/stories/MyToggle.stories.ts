import type { Meta, StoryObj } from '@storybook/vue3';

import MyToggle from '../MyToggle.vue';

const meta: Meta<typeof MyToggle> = {
  title: 'My Components/My Toggle',
  component: MyToggle,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MyToggle>;

// toggledOn: boolean;
// name?: string;

export const Default: Story = {
  args: {
    toggledOn: false,
    name: 'My Label',
  },
};

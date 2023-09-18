import type { Meta, StoryObj } from '@storybook/vue3';

import MyInput from '../MyInput.vue';

const meta: Meta<typeof MyInput> = {
  title: 'My Components/My Input',
  component: MyInput,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MyInput>;

// type: InputType;
// disabled?: boolean;
// large?: boolean;
// max?: string;
// min?: string;
// modelValue?: string;
// name?: string;
// title?: string;
// value?: string;

export const NumberDefault: Story = {
  args: {
    type: 'number',
    name: 'Number Default',
    title: 'Number Default',
    value: '0',
  },
};

import type { Meta, StoryObj } from '@storybook/angular';
import { RadioGroup } from './radio-group';

const meta: Meta<RadioGroup> = {
  title: 'Components/Radio group',
  component: RadioGroup,
  args: {
    legend: 'Delivery',
    value: 'standard',
    options: [
      { value: 'standard', label: 'Standard, free', description: '3 to 5 working days' },
      { value: 'express', label: 'Express, €6.90', description: 'Next working day if you order by 6 pm' },
      { value: 'pickup', label: 'Pick up in store', description: 'Not available for this item', disabled: true },
    ],
  },
  render: (args) => ({
    props: args,
    template: `<tes-radio-group [legend]="legend" [options]="options" [hint]="hint" [error]="error" [required]="required" [disabled]="disabled" [(value)]="value" />`,
  }),
};
export default meta;

type Story = StoryObj<RadioGroup>;

export const Default: Story = {};
export const Error: Story = { args: { value: null, required: true, error: 'Choose a delivery option' } };

import type { Meta, StoryObj } from '@storybook/angular';
import { TextField } from './text-field';

const meta: Meta<TextField> = {
  title: 'Components/Text field',
  component: TextField,
  args: { label: 'Email', hint: 'We send the receipt here.', type: 'email', autocomplete: 'email', required: true },
  render: (args) => ({
    props: args,
    template: `<div style="max-width:24rem"><tes-text-field [label]="label" [hint]="hint" [error]="error" [type]="type" [autocomplete]="autocomplete" [required]="required" [disabled]="disabled" /></div>`,
  }),
};
export default meta;

type Story = StoryObj<TextField>;

export const Default: Story = {};
export const WithError: Story = { args: { error: 'Enter an email address like name@example.com' } };
export const Disabled: Story = { args: { disabled: true } };

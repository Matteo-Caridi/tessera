import type { Meta, StoryObj } from '@storybook/angular';
import { Checkbox } from './checkbox';

const meta: Meta<Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { label: 'Send me a copy by email', checked: false },
};
export default meta;

type Story = StoryObj<Checkbox>;

export const Default: Story = {};
export const WithDescription: Story = {
  args: { label: 'Share usage data', description: 'Anonymous, used only to improve search results.' },
};
export const Error: Story = {
  args: { label: 'I accept the terms of service', required: true, error: 'You need to accept the terms to continue' },
};
export const Group: Story = {
  render: () => ({
    template: `
      <fieldset style="border:0;padding:0;margin:0">
        <legend style="font-weight:500;margin-bottom:4px">Notify me about</legend>
        <tes-checkbox label="New comments" [checked]="true" />
        <tes-checkbox label="Mentions" [checked]="true" />
        <tes-checkbox label="Weekly summary" />
      </fieldset>`,
    moduleMetadata: { imports: [Checkbox] },
  }),
};

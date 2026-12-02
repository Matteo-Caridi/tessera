import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from './button';

const meta: Meta<Button> = {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
  },
  args: { variant: 'primary', size: 'md', loading: false, block: false },
  render: (args) => ({
    props: args,
    template: `<button tes-button [variant]="variant" [size]="size" [loading]="loading" [block]="block">Save changes</button>`,
  }),
};
export default meta;

type Story = StoryObj<Button>;

export const Primary: Story = {};

export const Variants: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <button tes-button variant="primary">Publish</button>
        <button tes-button variant="secondary">Save draft</button>
        <button tes-button variant="ghost">Preview</button>
        <button tes-button variant="danger">Delete</button>
      </div>`,
  }),
};

export const Loading: Story = { args: { loading: true } };

export const AsLink: Story = {
  render: () => ({ template: `<a tes-button variant="secondary" href="#pricing">See pricing</a>` }),
};

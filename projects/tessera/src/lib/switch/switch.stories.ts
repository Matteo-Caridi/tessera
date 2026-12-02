import type { Meta, StoryObj } from '@storybook/angular';
import { Switch } from './switch';

const meta: Meta<Switch> = {
  title: 'Components/Switch',
  component: Switch,
  args: { label: 'Email notifications', description: 'A summary every Monday morning.', checked: true },
  render: (args) => ({
    props: args,
    template: `<div style="max-width:24rem"><tes-switch [label]="label" [description]="description" [(checked)]="checked" [disabled]="disabled" /></div>`,
  }),
};
export default meta;

export const Default: StoryObj<Switch> = {};
export const Off: StoryObj<Switch> = { args: { checked: false } };

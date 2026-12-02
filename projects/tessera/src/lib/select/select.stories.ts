import type { Meta, StoryObj } from '@storybook/angular';
import { Select } from './select';

const countries = [
  'Austria', 'Belgium', 'Croatia', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece',
  'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Netherlands', 'Poland', 'Portugal', 'Romania',
  'Slovakia', 'Slovenia', 'Spain', 'Sweden',
].map((name) => ({ value: name.toLowerCase(), label: name }));

const meta: Meta<Select> = {
  title: 'Components/Select',
  component: Select,
  args: { label: 'Country', options: countries, placeholder: 'Start typing a country', value: 'italy' },
  render: (args) => ({
    props: args,
    template: `<div style="max-width:20rem;min-height:20rem"><tes-select [label]="label" [options]="options" [placeholder]="placeholder" [hint]="hint" [error]="error" [required]="required" [disabled]="disabled" [(value)]="value" /></div>`,
  }),
};
export default meta;

type Story = StoryObj<Select>;

export const Default: Story = {};
export const Empty: Story = { args: { value: null, hint: 'Where you pay taxes.' } };
export const WithDisabledOptions: Story = {
  args: {
    label: 'Plan',
    value: 'team',
    placeholder: '',
    options: [
      { value: 'free', label: 'Free' },
      { value: 'team', label: 'Team' },
      { value: 'enterprise', label: 'Enterprise (contact sales)', disabled: true },
    ],
  },
};
export const Error: Story = { args: { value: null, required: true, error: 'Choose the country you live in' } };

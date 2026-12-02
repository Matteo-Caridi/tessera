import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { Tab, Tabs } from './tabs';

const meta: Meta<Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  decorators: [moduleMetadata({ imports: [Tab] })],
};
export default meta;

export const Default: StoryObj<Tabs> = {
  render: () => ({
    template: `
      <tes-tabs label="Project settings">
        <tes-tab label="General"><p>Name, description and default branch.</p></tes-tab>
        <tes-tab label="Members"><p>12 people have access to this project.</p></tes-tab>
        <tes-tab label="Billing" disabled><p>Only owners can see billing.</p></tes-tab>
        <tes-tab label="Danger zone"><p>Archive or delete the project.</p></tes-tab>
      </tes-tabs>`,
  }),
};

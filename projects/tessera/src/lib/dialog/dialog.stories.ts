import { signal } from '@angular/core';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { Button } from '../button/button';
import { Dialog } from './dialog';

const meta: Meta<Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  decorators: [moduleMetadata({ imports: [Button] })],
};
export default meta;

export const Confirmation: StoryObj<Dialog> = {
  render: () => ({
    props: { open: signal(false) },
    template: `
      <button tes-button variant="danger" (click)="open.set(true)">Delete project</button>
      <tes-dialog heading="Delete this project?" [(open)]="open">
        <p>The project and its 12 files will be removed for everyone. This cannot be undone.</p>
        <button tes-button tesDialogAction (click)="open.set(false)">Keep project</button>
        <button tes-button tesDialogAction variant="danger" (click)="open.set(false)">Delete project</button>
      </tes-dialog>`,
  }),
};

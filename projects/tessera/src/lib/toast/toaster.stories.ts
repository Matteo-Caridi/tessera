import { Component, inject } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from '../button/button';
import { ToastService } from './toast.service';
import { Toaster } from './toaster';

@Component({
  selector: 'tes-toast-demo',
  imports: [Button, Toaster],
  template: `
    <div style="display:flex;gap:12px;flex-wrap:wrap">
      <button tes-button (click)="saved()">Save</button>
      <button tes-button (click)="archived()">Archive</button>
      <button tes-button variant="danger" (click)="failed()">Simulate an error</button>
    </div>
    <tes-toaster />`,
})
class ToastDemo {
  private readonly toasts = inject(ToastService);
  saved() {
    this.toasts.show({ message: 'Changes saved', tone: 'success' });
  }
  archived() {
    this.toasts.show({ message: 'Project archived', action: { label: 'Undo', run: () => this.restored() } });
  }
  restored() {
    this.toasts.show({ message: 'Project restored' });
  }
  failed() {
    this.toasts.show({ message: 'Could not save: you are offline. Your changes are kept on this device.', tone: 'danger' });
  }
}

const meta: Meta<ToastDemo> = { title: 'Components/Toast', component: ToastDemo };
export default meta;

export const Playground: StoryObj<ToastDemo> = {};

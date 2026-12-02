import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Toast, ToastService } from './toast.service';

/**
 * Renders the toasts. Two live regions are always in the page, so screen
 * readers announce each message: errors interrupt, everything else waits.
 */
@Component({
  selector: 'tes-toaster',
  imports: [NgTemplateOutlet],
  templateUrl: './toaster.html',
  styleUrl: './toaster.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'tes-toaster',
    '(mouseenter)': 'service.pause()',
    '(mouseleave)': 'service.resume()',
    '(focusin)': 'service.pause()',
    '(focusout)': 'service.resume()',
  },
})
export class Toaster {
  protected readonly service = inject(ToastService);
  protected readonly polite = computed(() => this.service.toasts().filter((t) => t.tone !== 'danger'));
  protected readonly urgent = computed(() => this.service.toasts().filter((t) => t.tone === 'danger'));

  protected runAction(toast: Toast): void {
    toast.action?.run();
    this.service.dismiss(toast.id);
  }
}

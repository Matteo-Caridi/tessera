import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  effect,
  input,
  model,
  viewChild,
} from '@angular/core';
import { uniqueId } from '../shared/id';

// Native <dialog>: focus trap, Escape and focus restore come from the browser.
@Component({
  selector: 'tes-dialog',
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dialog {
  readonly heading = input.required<string>();
  readonly open = model(false);
  readonly closeOnBackdrop = input(true, { transform: booleanAttribute });

  protected readonly headingId = uniqueId('tes-dialog-heading');
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const element = this.dialog().nativeElement;
      if (this.open() && !element.open) element.showModal();
      if (!this.open() && element.open) element.close();
    });
  }

  protected handleClose(): void {
    this.open.set(false);
  }

  protected handleBackdrop(event: MouseEvent): void {
    if (this.closeOnBackdrop() && event.target === this.dialog().nativeElement) this.open.set(false);
  }
}

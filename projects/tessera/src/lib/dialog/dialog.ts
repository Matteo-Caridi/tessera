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

/**
 * A modal dialog built on the native `<dialog>` element: the browser traps
 * focus, makes the rest of the page inert, closes on Escape and returns
 * focus to the control that opened it.
 *
 * ```html
 * <tes-dialog heading="Delete project?" [(open)]="confirming">
 *   <p>The project and its 12 files will be removed. This cannot be undone.</p>
 *   <button tes-button tesDialogAction (click)="confirming.set(false)">Keep project</button>
 *   <button tes-button tesDialogAction variant="danger" (click)="delete()">Delete project</button>
 * </tes-dialog>
 * ```
 */
@Component({
  selector: 'tes-dialog',
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dialog {
  readonly heading = input.required<string>();
  readonly open = model(false);
  /** Clicking outside the panel closes the dialog. Turn off for forms that would lose input. */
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

  /** Fired by Escape and by `close()`: keeps `open` in sync. */
  protected handleClose(): void {
    this.open.set(false);
  }

  protected handleBackdrop(event: MouseEvent): void {
    if (this.closeOnBackdrop() && event.target === this.dialog().nativeElement) this.open.set(false);
  }
}

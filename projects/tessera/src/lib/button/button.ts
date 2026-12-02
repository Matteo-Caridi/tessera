import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'md' | 'sm';

/**
 * Applied to a native `<button>` or `<a>`, so the element keeps its own
 * semantics, keyboard behaviour and form submission.
 *
 * ```html
 * <button tes-button variant="primary" (click)="save()">Save changes</button>
 * ```
 */
@Component({
  selector: 'button[tes-button], a[tes-button]',
  templateUrl: './button.html',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'tes-button',
    '[class]': 'classes()',
    '[attr.aria-busy]': 'loading() || null',
    '[attr.aria-disabled]': 'loading() || null',
  },
})
export class Button {
  readonly variant = input<ButtonVariant>('secondary');
  readonly size = input<ButtonSize>('md');
  /** Keeps the button focusable and announced, but ignores clicks until the work is done. */
  readonly loading = input(false, { transform: booleanAttribute });
  readonly block = input(false, { transform: booleanAttribute });

  protected readonly classes = computed(() =>
    [
      `tes-button--${this.variant()}`,
      `tes-button--${this.size()}`,
      this.block() ? 'tes-button--block' : '',
      this.loading() ? 'tes-button--loading' : '',
    ].join(' '),
  );

  constructor() {
    // Capture phase: runs before any (click) handler the consumer binds on the same element.
    const element: HTMLElement = inject(ElementRef).nativeElement;
    const block = (event: Event) => {
      if (this.loading()) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };
    element.addEventListener('click', block, { capture: true });
    inject(DestroyRef).onDestroy(() => element.removeEventListener('click', block, { capture: true }));
  }
}

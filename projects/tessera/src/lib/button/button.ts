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
  // stays focusable while loading, clicks are ignored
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
    // capture phase, so it runs before the consumer's (click)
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

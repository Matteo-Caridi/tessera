import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  forwardRef,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { uniqueId } from '../shared/id';

export interface SelectOption<T = string> {
  value: T;
  label: string;
  disabled?: boolean;
}

// Editable combobox (ARIA 1.2 pattern): type to filter, arrows to move, Enter to pick.
@Component({
  selector: 'tes-select',
  templateUrl: './select.html',
  styleUrl: './select.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => Select), multi: true }],
  host: {
    class: 'tes-select',
    '[class.tes-select--invalid]': '!!error()',
    '(focusout)': 'handleFocusOut($event)',
  },
})
export class Select<T = string> implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly options = input.required<SelectOption<T>[]>();
  readonly hint = input<string>();
  readonly error = input<string | null>();
  readonly placeholder = input('');
  readonly noResults = input('No results');
  readonly required = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly value = model<T | null>(null);

  protected readonly id = uniqueId('tes-select');
  protected readonly listId = `${this.id}-list`;
  protected readonly open = signal(false);
  protected readonly query = signal('');
  protected readonly activeIndex = signal(-1);
  private readonly disabledByForm = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.disabledByForm());

  private readonly inputEl = viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly listEl = viewChild<ElementRef<HTMLElement>>('list');

  protected readonly selected = computed(() => this.options().find((o) => o.value === this.value()) ?? null);

  protected readonly filtered = computed(() => {
    const q = normalize(this.query());
    if (!q) return this.options();
    return this.options().filter((o) => normalize(o.label).includes(q));
  });

  protected readonly activeId = computed(() =>
    this.open() && this.activeIndex() >= 0 ? `${this.id}-option-${this.activeIndex()}` : null,
  );

  protected readonly describedBy = computed(
    () => [this.hint() ? `${this.id}-hint` : '', this.error() ? `${this.id}-error` : ''].filter(Boolean).join(' ') || null,
  );

  // what the input shows: the search text while typing, otherwise the selected label
  protected readonly inputText = computed(() => (this.open() ? this.query() : (this.selected()?.label ?? '')));

  private onChange: (value: T | null) => void = () => {};
  private onTouched: () => void = () => {};

  protected openList(): void {
    if (this.isDisabled() || this.open()) return;
    this.query.set('');
    this.open.set(true);
    const index = this.filtered().findIndex((o) => o.value === this.value());
    this.activeIndex.set(index >= 0 ? index : this.nextEnabled(-1, 1));
    this.scrollActive();
  }

  protected close(): void {
    this.open.set(false);
    this.activeIndex.set(-1);
  }

  protected handleInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.open.set(true);
    this.activeIndex.set(this.nextEnabled(-1, 1));
  }

  protected handleKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.open()) return this.openList();
        this.move(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!this.open()) return this.openList();
        this.move(-1);
        break;
      case 'Home':
      case 'End':
        if (!this.open()) return;
        event.preventDefault();
        this.activeIndex.set(
          event.key === 'Home' ? this.nextEnabled(-1, 1) : this.nextEnabled(this.filtered().length, -1),
        );
        this.scrollActive();
        break;
      case 'Enter': {
        if (!this.open()) return;
        event.preventDefault();
        const option = this.filtered()[this.activeIndex()];
        if (option) this.pick(option);
        break;
      }
      case 'Escape':
        if (this.open()) {
          event.preventDefault();
          this.close();
        }
        break;
    }
  }

  protected pick(option: SelectOption<T>): void {
    if (option.disabled) return;
    this.value.set(option.value);
    this.onChange(option.value);
    this.close();
    this.inputEl().nativeElement.focus();
  }

  protected handleFocusOut(event: FocusEvent): void {
    const host = (event.currentTarget as HTMLElement);
    if (event.relatedTarget instanceof Node && host.contains(event.relatedTarget)) return;
    this.close();
    this.onTouched();
  }

  private move(step: 1 | -1): void {
    const next = this.nextEnabled(this.activeIndex(), step);
    if (next >= 0) this.activeIndex.set(next);
    this.scrollActive();
  }

  private nextEnabled(from: number, step: 1 | -1): number {
    const list = this.filtered();
    for (let i = from + step; i >= 0 && i < list.length; i += step) if (!list[i].disabled) return i;
    return -1;
  }

  private scrollActive(): void {
    queueMicrotask(() => {
      const id = this.activeId();
      if (id) this.listEl()?.nativeElement.querySelector(`#${id}`)?.scrollIntoView?.({ block: 'nearest' });
    });
  }

  writeValue(value: T | null): void {
    this.value.set(value);
  }
  registerOnChange(fn: (value: T | null) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(disabled: boolean): void {
    this.disabledByForm.set(disabled);
  }
}

// case and accent insensitive: "citta" finds "Città"
function normalize(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

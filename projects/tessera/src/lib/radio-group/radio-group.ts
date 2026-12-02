import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { uniqueId } from '../shared/id';

export interface RadioOption<T = string> {
  value: T;
  label: string;
  description?: string;
  disabled?: boolean;
}

@Component({
  selector: 'tes-radio-group',
  templateUrl: './radio-group.html',
  styleUrl: './radio-group.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => RadioGroup), multi: true }],
  host: { class: 'tes-radio-group' },
})
export class RadioGroup<T = string> implements ControlValueAccessor {
  readonly legend = input.required<string>();
  readonly options = input.required<RadioOption<T>[]>();
  readonly hint = input<string>();
  readonly error = input<string | null>();
  readonly required = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly value = model<T | null>(null);

  // native radios share a name, so arrow keys move between them for free
  protected readonly name = uniqueId('tes-radio');
  private readonly disabledByForm = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.disabledByForm());
  protected readonly describedBy = computed(
    () =>
      [this.hint() ? `${this.name}-hint` : '', this.error() ? `${this.name}-error` : ''].filter(Boolean).join(' ') ||
      null,
  );

  private onChange: (value: T | null) => void = () => {};
  protected onTouched: () => void = () => {};

  protected select(option: RadioOption<T>): void {
    this.value.set(option.value);
    this.onChange(option.value);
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

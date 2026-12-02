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

@Component({
  selector: 'tes-checkbox',
  templateUrl: './checkbox.html',
  styleUrl: './checkbox.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => Checkbox), multi: true }],
  host: { class: 'tes-checkbox' },
})
export class Checkbox implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly description = input<string>();
  readonly error = input<string | null>();
  readonly required = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  // "select all" when only some items are selected
  readonly indeterminate = input(false, { transform: booleanAttribute });
  readonly checked = model(false);

  protected readonly id = uniqueId('tes-checkbox');
  private readonly disabledByForm = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.disabledByForm());
  protected readonly describedBy = computed(
    () =>
      [this.description() ? `${this.id}-description` : '', this.error() ? `${this.id}-error` : '']
        .filter(Boolean)
        .join(' ') || null,
  );

  private onChange: (checked: boolean) => void = () => {};
  protected onTouched: () => void = () => {};

  protected handleChange(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.checked.set(checked);
    this.onChange(checked);
  }

  writeValue(value: boolean | null): void {
    this.checked.set(!!value);
  }
  registerOnChange(fn: (checked: boolean) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(disabled: boolean): void {
    this.disabledByForm.set(disabled);
  }
}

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

export type TextFieldType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number';

/**
 * A labelled text input with an optional hint and error message.
 * The label is always visible: placeholders are not labels.
 *
 * ```html
 * <tes-text-field label="Email" type="email" autocomplete="email" [(value)]="email" />
 * <tes-text-field label="City" formControlName="city" [error]="cityError()" />
 * ```
 */
@Component({
  selector: 'tes-text-field',
  templateUrl: './text-field.html',
  styleUrl: './text-field.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TextField), multi: true }],
  host: { class: 'tes-text-field', '[class.tes-text-field--invalid]': '!!error()' },
})
export class TextField implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly hint = input<string>();
  /** When set, the field is marked invalid and the message is announced. */
  readonly error = input<string | null>();
  readonly type = input<TextFieldType>('text');
  readonly placeholder = input<string>('');
  readonly autocomplete = input<string>('off');
  readonly required = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly value = model<string>('');

  protected readonly id = uniqueId('tes-text-field');
  protected readonly hintId = `${this.id}-hint`;
  protected readonly errorId = `${this.id}-error`;
  private readonly disabledByForm = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.disabledByForm());
  protected readonly describedBy = computed(
    () => [this.hint() ? this.hintId : '', this.error() ? this.errorId : ''].filter(Boolean).join(' ') || null,
  );

  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected handleInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.value.set(value);
    this.onChange(value);
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(disabled: boolean): void {
    this.disabledByForm.set(disabled);
  }
}

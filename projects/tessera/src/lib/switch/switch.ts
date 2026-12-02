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

/**
 * An on/off setting that applies immediately. For choices confirmed later
 * with a submit button, use a checkbox instead.
 *
 * ```html
 * <tes-switch label="Email notifications" [(checked)]="notifications" />
 * ```
 */
@Component({
  selector: 'tes-switch',
  templateUrl: './switch.html',
  styleUrl: './switch.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => Switch), multi: true }],
  host: { class: 'tes-switch' },
})
export class Switch implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly description = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly checked = model(false);

  protected readonly id = uniqueId('tes-switch');
  protected readonly descriptionId = `${this.id}-description`;
  private readonly disabledByForm = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.disabledByForm());

  private onChange: (checked: boolean) => void = () => {};
  protected onTouched: () => void = () => {};

  protected toggle(): void {
    if (this.isDisabled()) return;
    this.checked.update((value) => !value);
    this.onChange(this.checked());
    this.onTouched();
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

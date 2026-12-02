import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Checkbox } from './checkbox';

@Component({
  imports: [Checkbox, ReactiveFormsModule],
  template: `<tes-checkbox label="I accept the terms" [error]="error()" [formControl]="accepted" />`,
})
class Host {
  accepted = new FormControl(false);
  error = signal<string | null>(null);
}

describe('Checkbox', () => {
  it('uses a native checkbox linked to its label', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    const label: HTMLLabelElement = fixture.nativeElement.querySelector('label');
    expect(input.type).toBe('checkbox');
    expect(label.htmlFor).toBe(input.id);
  });

  it('updates the form control when clicked', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('label').click();
    expect(fixture.componentInstance.accepted.value).toBe(true);
  });

  it('shows the error and marks the input invalid', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    fixture.componentInstance.error.set('You need to accept the terms to continue');
    await fixture.whenStable();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(fixture.nativeElement.querySelector('[role="alert"]').textContent).toContain('accept the terms');
  });
});

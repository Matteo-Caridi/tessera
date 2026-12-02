import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TextField } from './text-field';

@Component({
  imports: [TextField, ReactiveFormsModule],
  template: `<tes-text-field label="Email" hint="Work address" [error]="error()" [formControl]="email" />`,
})
class Host {
  email = new FormControl('a@b.it');
  error = signal<string | null>(null);
}

describe('TextField', () => {
  function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    return { fixture, host: fixture.componentInstance, root, input: root.querySelector('input')! };
  }

  it('links the visible label and the hint to the input', () => {
    const { root, input } = setup();
    const label = root.querySelector('label')!;
    expect(label.htmlFor).toBe(input.id);
    expect(input.getAttribute('aria-describedby')).toBe(root.querySelector('.tes-text-field__hint')!.id);
  });

  it('works with reactive forms in both directions', async () => {
    const { fixture, host, input } = setup();
    expect(input.value).toBe('a@b.it');
    input.value = 'c@d.it';
    input.dispatchEvent(new Event('input'));
    expect(host.email.value).toBe('c@d.it');
    host.email.disable();
    await fixture.whenStable();
    expect(input.disabled).toBe(true);
  });

  it('announces the error and marks the input invalid', async () => {
    const { fixture, host, root, input } = setup();
    host.error.set('Enter a valid email');
    await fixture.whenStable();
    const error = root.querySelector('.tes-text-field__error')!;
    expect(error.getAttribute('role')).toBe('alert');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toContain(error.id);
  });
});

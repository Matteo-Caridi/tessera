import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Select, SelectOption } from './select';

@Component({
  imports: [Select, ReactiveFormsModule],
  template: `<tes-select label="City" [options]="cities" [formControl]="city" />`,
})
class Host {
  cities: SelectOption[] = [
    { value: 'to', label: 'Torino' },
    { value: 'mi', label: 'Milano', disabled: true },
    { value: 'fo', label: 'Forlì' },
    { value: 'ge', label: 'Genova' },
  ];
  city = new FormControl<string | null>(null);
}

describe('Select', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('[role="combobox"]');
    const key = async (k: string) => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
      await fixture.whenStable();
    };
    const type = async (text: string) => {
      input.value = text;
      input.dispatchEvent(new Event('input'));
      await fixture.whenStable();
    };
    const options = () => [...fixture.nativeElement.querySelectorAll('[role="option"]')] as HTMLElement[];
    return { fixture, input, key, type, options };
  }

  it('opens with the arrow key and skips disabled options', async () => {
    const { fixture, input, key } = await setup();
    await key('ArrowDown');
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(input.getAttribute('aria-activedescendant')).toMatch(/option-0$/);
    await key('ArrowDown');
    expect(input.getAttribute('aria-activedescendant')).toMatch(/option-2$/);
    await key('Enter');
    expect(fixture.componentInstance.city.value).toBe('fo');
    expect(input.value).toBe('Forlì');
    expect(input.getAttribute('aria-expanded')).toBe('false');
  });

  it('filters ignoring case and accents', async () => {
    const { type, options } = await setup();
    await type('FORLI');
    expect(options().map((o) => o.textContent?.trim())).toEqual(['Forlì']);
  });

  it('shows a message when nothing matches', async () => {
    const { fixture, type, options } = await setup();
    await type('Roma');
    expect(options().length).toBe(0);
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toContain('No results');
  });

  it('closes on Escape without changing the value', async () => {
    const { fixture, input, key } = await setup();
    fixture.componentInstance.city.setValue('ge');
    await fixture.whenStable();
    await key('ArrowDown');
    await key('ArrowDown');
    await key('Escape');
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(fixture.componentInstance.city.value).toBe('ge');
    expect(input.value).toBe('Genova');
  });
});

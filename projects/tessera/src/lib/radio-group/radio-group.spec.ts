import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RadioGroup, RadioOption } from './radio-group';

@Component({
  imports: [RadioGroup, ReactiveFormsModule],
  template: `<tes-radio-group legend="Delivery" [options]="options" [formControl]="delivery" />`,
})
class Host {
  options: RadioOption[] = [
    { value: 'standard', label: 'Standard', description: '3 to 5 working days' },
    { value: 'express', label: 'Express', description: 'Next working day' },
  ];
  delivery = new FormControl('standard');
}

describe('RadioGroup', () => {
  it('groups native radios under a legend', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('legend')?.textContent).toContain('Delivery');
    const radios = [...root.querySelectorAll('input[type="radio"]')] as HTMLInputElement[];
    expect(radios.length).toBe(2);
    expect(new Set(radios.map((r) => r.name)).size).toBe(1);
    expect(radios[0].checked).toBe(true);
  });

  it('writes the chosen value to the form control', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    (fixture.nativeElement.querySelectorAll('label')[1] as HTMLLabelElement).click();
    expect(fixture.componentInstance.delivery.value).toBe('express');
  });
});

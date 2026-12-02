import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Switch } from './switch';

@Component({
  imports: [Switch],
  template: `<tes-switch label="Notifications" description="By email" [(checked)]="on" />`,
})
class Host {
  on = signal(false);
}

describe('Switch', () => {
  it('exposes the switch role and toggles the bound value', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const control: HTMLButtonElement = fixture.nativeElement.querySelector('[role="switch"]');
    expect(control.getAttribute('aria-checked')).toBe('false');
    expect(control.textContent).toContain('Notifications');

    control.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.on()).toBe(true);
    expect(control.getAttribute('aria-checked')).toBe('true');
  });
});

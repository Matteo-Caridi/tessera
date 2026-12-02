import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `<button tes-button variant="primary" [loading]="loading()" (click)="clicks = clicks + 1">Save</button>`,
})
class Host {
  loading = signal(false);
  clicks = 0;
}

describe('Button', () => {
  function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    return { fixture, host: fixture.componentInstance, button };
  }

  it('keeps the native button and applies the variant', () => {
    const { button } = setup();
    expect(button.tagName).toBe('BUTTON');
    expect(button.classList).toContain('tes-button--primary');
    expect(button.textContent?.trim()).toBe('Save');
  });

  it('ignores clicks while loading and says it is busy', async () => {
    const { fixture, host, button } = setup();
    host.loading.set(true);
    await fixture.whenStable();
    button.click();
    expect(host.clicks).toBe(0);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.disabled).toBe(false);
  });

  it('handles clicks when not loading', () => {
    const { host, button } = setup();
    button.click();
    expect(host.clicks).toBe(1);
  });
});

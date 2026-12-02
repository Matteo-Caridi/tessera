import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Tab, Tabs } from './tabs';

@Component({
  imports: [Tabs, Tab],
  template: `
    <tes-tabs label="Project settings">
      <tes-tab label="General">General settings</tes-tab>
      <tes-tab label="Billing" disabled>Billing settings</tes-tab>
      <tes-tab label="Members">Member list</tes-tab>
    </tes-tabs>`,
})
class Host {}

describe('Tabs', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const tabs = () => [...root.querySelectorAll('[role="tab"]')] as HTMLButtonElement[];
    const panel = () => root.querySelector('[role="tabpanel"]') as HTMLElement;
    return { fixture, root, tabs, panel };
  }

  it('links tabs and panel with roving tabindex', async () => {
    const { tabs, panel, root } = await setup();
    expect(root.querySelector('[role="tablist"]')?.getAttribute('aria-label')).toBe('Project settings');
    expect(tabs().map((t) => t.tabIndex)).toEqual([0, -1, -1]);
    expect(panel().getAttribute('aria-labelledby')).toBe(tabs()[0].id);
    expect(panel().textContent).toContain('General settings');
  });

  it('moves with the arrow keys and skips disabled tabs', async () => {
    const { fixture, tabs, panel } = await setup();
    tabs()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(tabs()[2].getAttribute('aria-selected')).toBe('true');
    expect(panel().textContent).toContain('Member list');
    tabs()[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(tabs()[0].getAttribute('aria-selected')).toBe('true');
  });
});

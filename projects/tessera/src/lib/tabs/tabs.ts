import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChildren,
  input,
  model,
  viewChild,
  viewChildren,
} from '@angular/core';
import { uniqueId } from '../shared/id';

@Component({
  selector: 'tes-tab',
  template: '<ng-template><ng-content /></ng-template>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tab {
  readonly label = input.required<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly content = viewChild.required(TemplateRef);
}

// APG tabs pattern with automatic activation: arrows move and select, Home/End jump.
@Component({
  selector: 'tes-tabs',
  imports: [NgTemplateOutlet],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'tes-tabs' },
})
export class Tabs {
  // accessible name of the tab list, e.g. "Project settings"
  readonly label = input.required<string>();
  readonly selectedIndex = model(0);

  protected readonly tabs = contentChildren(Tab);
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');
  protected readonly id = uniqueId('tes-tabs');
  protected readonly current = computed(() => this.tabs()[this.selectedIndex()] ?? null);

  protected select(index: number): void {
    if (this.tabs()[index]?.disabled()) return;
    this.selectedIndex.set(index);
  }

  protected handleKeydown(event: KeyboardEvent): void {
    const count = this.tabs().length;
    const from = this.selectedIndex();
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = this.step(from, 1);
    else if (event.key === 'ArrowLeft') next = this.step(from, -1);
    else if (event.key === 'Home') next = this.step(-1, 1);
    else if (event.key === 'End') next = this.step(count, -1);
    if (next === null) return;
    event.preventDefault();
    this.selectedIndex.set(next);
    this.buttons()[next]?.nativeElement.focus();
  }

  // next enabled tab, wrapping around
  private step(from: number, dir: 1 | -1): number {
    const tabs = this.tabs();
    for (let i = 1; i <= tabs.length; i++) {
      const index = (((from + dir * i) % tabs.length) + tabs.length) % tabs.length;
      if (!tabs[index].disabled()) return index;
    }
    return from;
  }
}

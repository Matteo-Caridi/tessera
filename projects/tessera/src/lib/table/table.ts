import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  model,
  signal,
} from '@angular/core';

export interface TableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: 'start' | 'end';
  // custom text for the cell, e.g. a formatted price
  format?: (row: T) => string;
}

export interface TableSort {
  key: string;
  direction: 'ascending' | 'descending';
}

@Component({
  selector: 'tes-table',
  templateUrl: './table.html',
  styleUrl: './table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'tes-table' },
})
export class Table<T extends object> {
  readonly caption = input.required<string>();
  readonly columns = input.required<TableColumn<T>[]>();
  readonly rows = input.required<T[]>();
  readonly pageSize = input(10);
  readonly emptyText = input('No data to show');
  readonly sort = model<TableSort | null>(null);

  // back to the first page whenever the data or the sort changes
  readonly page = linkedSignal({ source: () => [this.rows(), this.sort()], computation: () => 0 });

  protected readonly announcement = signal('');

  private readonly collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

  protected readonly sorted = computed(() => {
    const sort = this.sort();
    const rows = this.rows();
    if (!sort) return rows;
    const dir = sort.direction === 'ascending' ? 1 : -1;
    const key = sort.key as keyof T;
    return [...rows].sort((a, b) => dir * this.compare(a[key], b[key]));
  });

  protected readonly pageCount = computed(() => Math.max(1, Math.ceil(this.rows().length / this.pageSize())));

  protected readonly visible = computed(() => {
    const start = this.page() * this.pageSize();
    return this.sorted().slice(start, start + this.pageSize());
  });

  protected readonly range = computed(() => {
    const total = this.rows().length;
    if (!total) return '0 results';
    const start = this.page() * this.pageSize() + 1;
    const end = Math.min(total, start + this.pageSize() - 1);
    return `${start}–${end} of ${total}`;
  });

  protected ariaSort(column: TableColumn<T>): string | null {
    if (!column.sortable) return null;
    return this.sort()?.key === column.key ? this.sort()!.direction : 'none';
  }

  protected toggleSort(column: TableColumn<T>): void {
    const current = this.sort();
    const direction =
      current?.key === column.key && current.direction === 'ascending' ? 'descending' : 'ascending';
    this.sort.set({ key: column.key, direction });
    this.announcement.set(`Sorted by ${column.header}, ${direction}`);
  }

  protected goTo(page: number): void {
    this.page.set(Math.min(Math.max(page, 0), this.pageCount() - 1));
    this.announcement.set(`Page ${this.page() + 1} of ${this.pageCount()}`);
  }

  protected cell(row: T, column: TableColumn<T>): string {
    if (column.format) return column.format(row);
    const value = row[column.key];
    return value == null ? '' : String(value);
  }

  private compare(a: unknown, b: unknown): number {
    if (a == null) return b == null ? 0 : 1;
    if (b == null) return -1;
    if (typeof a === 'number' && typeof b === 'number') return a - b;
    if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
    return this.collator.compare(String(a), String(b));
  }
}

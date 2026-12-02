import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Table, TableColumn } from './table';

interface Invoice {
  number: string;
  customer: string;
  amount: number;
}

@Component({
  imports: [Table],
  template: `<tes-table caption="Invoices" [columns]="columns" [rows]="rows" [pageSize]="2" />`,
})
class Host {
  columns: TableColumn<Invoice>[] = [
    { key: 'number', header: 'Number', sortable: true },
    { key: 'customer', header: 'Customer', sortable: true },
    { key: 'amount', header: 'Amount', sortable: true, align: 'end', format: (r) => `€${r.amount}` },
  ];
  rows: Invoice[] = [
    { number: 'INV-2', customer: 'Zeta', amount: 120 },
    { number: 'INV-10', customer: 'alfa', amount: 80 },
    { number: 'INV-1', customer: 'Beta', amount: 300 },
  ];
}

describe('Table', () => {
  async function setup() {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const column = (i: number) => [...root.querySelectorAll('tbody tr')].map((tr) => tr.children[i].textContent?.trim());
    const header = (i: number) => root.querySelectorAll('th')[i] as HTMLElement;
    const click = async (el: Element | null) => {
      (el as HTMLElement).click();
      await fixture.whenStable();
    };
    return { fixture, root, column, header, click };
  }

  it('renders a captioned table with formatted cells and paginates', async () => {
    const { root, column } = await setup();
    expect(root.querySelector('caption')?.textContent).toContain('Invoices');
    expect(column(2)).toEqual(['€120', '€80']);
    expect(root.querySelector('.tes-table__range')?.textContent).toContain('1–2 of 3');
  });

  it('sorts numbers and text naturally and exposes aria-sort', async () => {
    const { header, column, click } = await setup();
    await click(header(0).querySelector('button'));
    expect(header(0).getAttribute('aria-sort')).toBe('ascending');
    expect(column(0)).toEqual(['INV-1', 'INV-2']);
    await click(header(2).querySelector('button'));
    await click(header(2).querySelector('button'));
    expect(header(2).getAttribute('aria-sort')).toBe('descending');
    expect(column(2)).toEqual(['€300', '€120']);
    await click(header(1).querySelector('button'));
    expect(column(1)).toEqual(['alfa', 'Beta']);
  });

  it('goes to the next page and back to the first one after sorting', async () => {
    const { root, column, header, click } = await setup();
    await click([...root.querySelectorAll('.tes-table__page')].find((b) => b.textContent?.includes('Next')) ?? null);
    expect(column(0)).toEqual(['INV-1']);
    await click(header(0).querySelector('button'));
    expect(root.querySelector('.tes-table__page-number')?.textContent).toContain('Page 1 of 2');
  });
});

import type { Meta, StoryObj } from '@storybook/angular';
import { Table, TableColumn } from './table';

interface Order {
  id: string;
  customer: string;
  city: string;
  date: Date;
  total: number;
  status: string;
}

const customers = ['Rossi Arredamenti', 'Bianchi & Figli', 'Ferretti Srl', 'Studio Gallo', 'Conti Ottica', 'Moretti Café', 'Ricci Sport', 'Lombardi Libri'];
const cities = ['Torino', 'Milano', 'Genova', 'Bologna', 'Verona'];
const statuses = ['Paid', 'Pending', 'Overdue', 'Paid', 'Paid'];
const orders: Order[] = Array.from({ length: 37 }, (_, i) => ({
  id: `ORD-${1040 + i}`,
  customer: customers[(i * 5) % customers.length],
  city: cities[(i * 3) % cities.length],
  date: new Date(2026, 10, 1 + ((i * 7) % 30)),
  total: Math.round(((i * 7919) % 2400) + 49.9) + 0.9,
  status: statuses[i % statuses.length],
}));

const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });
const day = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

const columns: TableColumn<Order>[] = [
  { key: 'id', header: 'Order', sortable: true },
  { key: 'customer', header: 'Customer', sortable: true },
  { key: 'city', header: 'City', sortable: true },
  { key: 'date', header: 'Date', sortable: true, format: (o) => day.format(o.date) },
  { key: 'status', header: 'Status' },
  { key: 'total', header: 'Total', sortable: true, align: 'end', format: (o) => euro.format(o.total) },
];

const meta: Meta<Table<Order>> = {
  title: 'Components/Table',
  component: Table,
  args: { caption: 'Orders in November', columns, rows: orders, pageSize: 10 },
};
export default meta;

type Story = StoryObj<Table<Order>>;

export const Default: Story = {};
export const SortedByTotal: Story = { args: { sort: { key: 'total', direction: 'descending' } } };
export const Empty: Story = { args: { rows: [], emptyText: 'No orders yet. They will appear here as soon as a customer pays.' } };

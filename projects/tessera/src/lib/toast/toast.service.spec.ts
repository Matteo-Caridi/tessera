import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('closes a toast after its duration', () => {
    const service = TestBed.inject(ToastService);
    service.show({ message: 'Saved' });
    expect(service.toasts().length).toBe(1);
    vi.advanceTimersByTime(5_000);
    expect(service.toasts().length).toBe(0);
  });

  it('keeps toasts while paused', () => {
    const service = TestBed.inject(ToastService);
    service.show({ message: 'Saved' });
    service.pause();
    vi.advanceTimersByTime(20_000);
    expect(service.toasts().length).toBe(1);
    service.resume();
    vi.advanceTimersByTime(5_000);
    expect(service.toasts().length).toBe(0);
  });

  it('shows at most three at a time', () => {
    const service = TestBed.inject(ToastService);
    for (const n of [1, 2, 3, 4]) service.show({ message: `Message ${n}` });
    expect(service.toasts().map((t) => t.message)).toEqual(['Message 2', 'Message 3', 'Message 4']);
  });

  it('gives toasts with an action more time', () => {
    const service = TestBed.inject(ToastService);
    service.show({ message: 'Archived', action: { label: 'Undo', run: () => {} } });
    vi.advanceTimersByTime(5_000);
    expect(service.toasts().length).toBe(1);
  });
});

import { Injectable, signal } from '@angular/core';

export type ToastTone = 'neutral' | 'success' | 'warning' | 'danger';

export interface ToastOptions {
  message: string;
  tone?: ToastTone;
  /** Optional single action, such as "Undo". */
  action?: { label: string; run: () => void };
  /** Milliseconds before closing. Defaults to 5 s, or 10 s when there is an action. */
  duration?: number;
}

export interface Toast extends Required<Pick<ToastOptions, 'message' | 'tone' | 'duration'>> {
  id: number;
  action?: ToastOptions['action'];
}

/**
 * Short confirmations that do not interrupt the user. Add `<tes-toaster />`
 * once, near the root of the application, then:
 *
 * ```ts
 * toasts.show({ message: 'Project archived', action: { label: 'Undo', run: () => restore() } });
 * ```
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 0;
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();
  private readonly items = signal<Toast[]>([]);
  readonly toasts = this.items.asReadonly();

  show(options: ToastOptions): number {
    const toast: Toast = {
      id: ++this.nextId,
      message: options.message,
      tone: options.tone ?? 'neutral',
      action: options.action,
      duration: options.duration ?? (options.action ? 10_000 : 5_000),
    };
    // At most three on screen: older ones make room.
    this.items.update((list) => [...list, toast].slice(-3));
    this.schedule(toast);
    return toast.id;
  }

  dismiss(id: number): void {
    clearTimeout(this.timers.get(id));
    this.timers.delete(id);
    this.items.update((list) => list.filter((t) => t.id !== id));
  }

  /** Stops every timer while the pointer or focus is on the toasts, so nothing closes mid-read. */
  pause(): void {
    for (const timer of this.timers.values()) clearTimeout(timer);
    this.timers.clear();
  }

  resume(): void {
    for (const toast of this.items()) this.schedule(toast);
  }

  private schedule(toast: Toast): void {
    if (toast.duration <= 0) return;
    clearTimeout(this.timers.get(toast.id));
    this.timers.set(
      toast.id,
      setTimeout(() => this.dismiss(toast.id), toast.duration),
    );
  }
}

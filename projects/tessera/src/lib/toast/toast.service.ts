import { Injectable, signal } from '@angular/core';

export type ToastTone = 'neutral' | 'success' | 'warning' | 'danger';

export interface ToastOptions {
  message: string;
  tone?: ToastTone;
  action?: { label: string; run: () => void };
  /** ms, default 5000 (10000 with an action) */
  duration?: number;
}

export interface Toast extends Required<Pick<ToastOptions, 'message' | 'tone' | 'duration'>> {
  id: number;
  action?: ToastOptions['action'];
}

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
    // max 3 on screen
    this.items.update((list) => [...list, toast].slice(-3));
    this.schedule(toast);
    return toast.id;
  }

  dismiss(id: number): void {
    clearTimeout(this.timers.get(id));
    this.timers.delete(id);
    this.items.update((list) => list.filter((t) => t.id !== id));
  }

  // called on hover/focus so a toast doesn't disappear while someone reads it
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

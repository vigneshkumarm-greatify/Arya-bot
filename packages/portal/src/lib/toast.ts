// Simple toast notifications
class ToastManager {
  private toasts: { id: string; message: string; type: 'success' | 'error' | 'info' }[] = [];
  private listeners: ((toasts: any[]) => void)[] = [];

  private notify() {
    this.listeners.forEach(listener => listener(this.toasts));
  }

  success(message: string) {
    const id = Math.random().toString(36).substr(2, 9);
    this.toasts.push({ id, message, type: 'success' });
    this.notify();
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      this.remove(id);
    }, 3000);
  }

  error(message: string) {
    const id = Math.random().toString(36).substr(2, 9);
    this.toasts.push({ id, message, type: 'error' });
    this.notify();
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      this.remove(id);
    }, 5000);
  }

  info(message: string) {
    const id = Math.random().toString(36).substr(2, 9);
    this.toasts.push({ id, message, type: 'info' });
    this.notify();
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      this.remove(id);
    }, 3000);
  }

  private remove(id: string) {
    this.toasts = this.toasts.filter(toast => toast.id !== id);
    this.notify();
  }

  subscribe(callback: (toasts: any[]) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }
}

export const toast = new ToastManager();
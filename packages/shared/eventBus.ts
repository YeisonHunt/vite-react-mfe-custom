// Shared Event Bus for cross-microfrontend communication
type EventCallback = (data: any) => void;

class EventBus {
  private events: Map<string, EventCallback[]> = new Map();

  on(event: string, callback: EventCallback) {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event)!.push(callback);
  }

  off(event: string, callback: EventCallback) {
    const callbacks = this.events.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  emit(event: string, data?: any) {
    // Emit locally
    const callbacks = this.events.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }

    // Also broadcast to parent window and all sibling iframes
    if (typeof window !== 'undefined') {
      const message = { type: 'EVENT_BUS', event, data };
      
      // If we're in an iframe, send to parent
      if (window.parent !== window) {
        window.parent.postMessage(message, '*');
      }
      
      // If we're the parent, broadcast to all iframes
      if (window.parent === window) {
        const iframes = document.querySelectorAll('iframe');
        iframes.forEach(iframe => {
          iframe.contentWindow?.postMessage(message, '*');
        });
      }
    }
  }
}

// Global singleton instance
const eventBus = new EventBus();

// Listen for postMessage events from other windows/iframes
if (typeof window !== 'undefined') {
  window.addEventListener('message', (event) => {
    // Accept messages from localhost only for security
    if (event.origin.includes('localhost') && event.data?.type === 'EVENT_BUS') {
      const { event: eventName, data } = event.data;
      
      // Trigger local callbacks
      const callbacks = eventBus['events'].get(eventName);
      if (callbacks) {
        callbacks.forEach(callback => callback(data));
      }
    }
  });

  // Make it available globally
  (window as any).__EVENT_BUS__ = eventBus;
}

export default eventBus;

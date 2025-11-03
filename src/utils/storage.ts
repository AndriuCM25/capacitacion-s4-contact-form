import type { QueuedMessage, Metric } from '../types/contact';

const QUEUE_KEY = 'offline-contact-queue';
const METRICS_KEY = 'contact-metrics';
const SENT_KEYS_KEY = 'sent-idempotency-keys';

export const storage = {
  // Offline Queue
  getQueue: (): QueuedMessage[] => {
    try {
      return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]');
    } catch {
      return [];
    }
  },

  setQueue: (queue: QueuedMessage[]) => {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  },

  // Metrics
  getMetrics: (): Metric[] => {
    try {
      return JSON.parse(localStorage.getItem(METRICS_KEY) || '[]');
    } catch {
      return [];
    }
  },

  addMetric: (metric: Metric) => {
    const metrics = storage.getMetrics();
    metrics.push(metric);
    const recentMetrics = metrics.slice(-100);
    localStorage.setItem(METRICS_KEY, JSON.stringify(recentMetrics));
  },

  // Idempotency Keys
  isKeySent: (key: string): boolean => {
    try {
      const sentKeys = JSON.parse(localStorage.getItem(SENT_KEYS_KEY) || '[]');
      return sentKeys.includes(key);
    } catch {
      return false;
    }
  },

  markKeyAsSent: (key: string) => {
    try {
      const sentKeys = JSON.parse(localStorage.getItem(SENT_KEYS_KEY) || '[]');
      sentKeys.push(key);
      const recentKeys = sentKeys.slice(-1000);
      localStorage.setItem(SENT_KEYS_KEY, JSON.stringify(recentKeys));
    } catch (error) {
      console.warn('Error marking key as sent:', error);
    }
  }
};
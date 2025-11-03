export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  budget?: string;
  consent: boolean;
}

export interface QueuedMessage {
  id: string;
  payload: ContactFormData;
  idempotencyKey: string;
  createdAt: number;
  retries: number;
}

export interface Metric {
  timestamp: number;
  success: boolean;
  latency: number;
  endpoint: string;
}
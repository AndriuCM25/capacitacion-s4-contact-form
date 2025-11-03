import axios from 'axios';
import type { ContactFormData } from '../types/contact'; // Cambiar esta línea
import { storage } from '../utils/storage';

const api = axios.create({ 
  baseURL: '/api',
  timeout: 3000
});

export async function sendContact(payload: ContactFormData, idempotencyKey: string) {
  if (storage.isKeySent(idempotencyKey)) {
    throw new Error('Message already sent');
  }

  const maxRetries = 3;
  let lastError: any;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const t0 = performance.now();
    
    try {
      const response = await api.post('/contact', payload, {
        headers: {
          'Idempotency-Key': idempotencyKey
        }
      });

      const t1 = performance.now();
      const latency = t1 - t0;

      storage.markKeyAsSent(idempotencyKey);

      return {
        ...response.data,
        latency,
        attempt: attempt + 1
      };

    } catch (error: any) {
      lastError = error;
      const t1 = performance.now();
      
      // Registrar métrica de error si tienes el sistema de métricas
      console.log('Error en intento', attempt + 1, error);

      if (error.response?.status >= 400 && error.response?.status < 500 && error.response?.status !== 408) {
        break;
      }

      if (attempt < maxRetries) {
        const backoffTime = 1000 * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, backoffTime));
      }
    }
  }

  throw lastError;
}
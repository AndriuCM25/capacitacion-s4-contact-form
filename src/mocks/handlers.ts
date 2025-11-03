import { http, HttpResponse, delay } from 'msw';

export const handlers = [
  http.post('/api/contact', async ({ request }) => {
    await delay(600 + Math.random() * 1000);
    
    const random = Math.random();
    
    if (random < 0.1) {
      await delay(5000);
      return HttpResponse.json({ error: 'Timeout' }, { status: 408 });
    } else if (random < 0.2) {
      return HttpResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    } else if (random < 0.3) {
      return HttpResponse.json({ error: 'Service Temporarily Unavailable' }, { status: 503 });
    }
    
    const body = await request.json() as any; // Type assertion aquí
    const idempotencyKey = request.headers.get('Idempotency-Key');
    
    // Crear objeto de respuesta sin usar spread en tipos desconocidos
    const responseData = {
      status: 'queued', 
      id: crypto.randomUUID(), 
      idempotencyKey,
      ...body 
    };
    
    return HttpResponse.json(responseData, { status: 202 });
  }),
];
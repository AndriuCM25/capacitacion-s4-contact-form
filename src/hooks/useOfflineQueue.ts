import { useState, useEffect, useCallback } from 'react';
import type { QueuedMessage, ContactFormData } from '../types/contact';
import { storage } from '../utils/storage';
import { sendContact } from '../api/contactApi';

export function useOfflineQueue() {
  const [queue, setQueue] = useState<QueuedMessage[]>([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    setQueue(storage.getQueue());
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      processQueue();
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addToQueue = useCallback((payload: ContactFormData, idempotencyKey: string) => {
    const newMessage: QueuedMessage = {
      id: crypto.randomUUID(),
      payload,
      idempotencyKey,
      createdAt: Date.now(),
      retries: 0
    };

    const newQueue = [...queue, newMessage];
    setQueue(newQueue);
    storage.setQueue(newQueue);
  }, [queue]);

  const removeFromQueue = useCallback((id: string) => {
    const newQueue = queue.filter(item => item.id !== id);
    setQueue(newQueue);
    storage.setQueue(newQueue);
  }, [queue]);

  const processQueue = useCallback(async () => {
    if (!isOnline || queue.length === 0) return;

    const successfulIds: string[] = [];

    for (const message of queue) {
      try {
        await sendContact(message.payload, message.idempotencyKey);
        successfulIds.push(message.id);
      } catch (error) {
        console.warn(`Failed to send queued message ${message.id}:`, error);
        const updatedQueue = queue.map(item => 
          item.id === message.id 
            ? { ...item, retries: item.retries + 1 }
            : item
        );
        setQueue(updatedQueue);
        storage.setQueue(updatedQueue);
      }
    }

    successfulIds.forEach(id => removeFromQueue(id));
  }, [queue, isOnline, removeFromQueue]);

  return {
    queue,
    isOnline,
    addToQueue,
    removeFromQueue,
    processQueue,
    queueCount: queue.length
  };
}
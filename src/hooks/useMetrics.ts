import { useState, useEffect } from 'react';
import type { Metric } from '../types/contact';
import { storage } from '../utils/storage';

export function useMetrics() {
  const [metrics, setMetrics] = useState<Metric[]>([]);

  useEffect(() => {
    setMetrics(storage.getMetrics());
  }, []);

  const addMetric = (metric: Metric) => {
    storage.addMetric(metric);
    setMetrics(storage.getMetrics());
  };

  const successCount = metrics.filter(m => m.success).length;
  const errorCount = metrics.filter(m => !m.success).length;
  const successRate = metrics.length > 0 ? (successCount / metrics.length) * 100 : 0;
  
  const successfulRequests = metrics.filter(m => m.success);
  const averageLatency = successfulRequests.length > 0 
    ? successfulRequests.reduce((sum, m) => sum + m.latency, 0) / successfulRequests.length 
    : 0;

  return {
    metrics,
    addMetric,
    successCount,
    errorCount,
    successRate,
    averageLatency
  };
}
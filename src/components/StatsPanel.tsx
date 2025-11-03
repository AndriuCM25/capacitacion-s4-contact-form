import React from 'react';

export const StatsPanel: React.FC = () => {
  // Eliminamos la variable theme no utilizada

  // Datos de ejemplo para las estadísticas
  const stats = {
    successCount: 24,
    errorCount: 3,
    successRate: 89,
    averageLatency: 320,
    queueCount: 0,
    isOnline: true
  };

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
        <span className="mr-2">📊</span>
        Métricas en Tiempo Real
      </h3>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <span className="text-green-700 dark:text-green-300 font-medium">Éxitos</span>
          <span className="text-green-700 dark:text-green-300 font-bold">{stats.successCount}</span>
        </div>

        <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
          <span className="text-red-700 dark:text-red-300 font-medium">Errores</span>
          <span className="text-red-700 dark:text-red-300 font-bold">{stats.errorCount}</span>
        </div>

        <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <span className="text-blue-700 dark:text-blue-300 font-medium">Tasa de Éxito</span>
          <span className="text-blue-700 dark:text-blue-300 font-bold">{stats.successRate}%</span>
        </div>

        <div className="flex justify-between items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
          <span className="text-purple-700 dark:text-purple-300 font-medium">Latencia</span>
          <span className="text-purple-700 dark:text-purple-300 font-bold">{stats.averageLatency}ms</span>
        </div>

        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <span className="text-gray-700 dark:text-gray-300 font-medium">Estado</span>
          <span className={`font-bold ${
            stats.isOnline 
              ? 'text-green-600 dark:text-green-400' 
              : 'text-red-600 dark:text-red-400'
          }`}>
            {stats.isOnline ? '🟢 Online' : '🔴 Offline'}
          </span>
        </div>
      </div>
    </div>
  );
};
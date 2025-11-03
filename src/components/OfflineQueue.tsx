import React from 'react';

export const OfflineQueue: React.FC = () => {
  const queueCount = 0; // Ejemplo: sin mensajes en cola
  const isOnline = true; // Ejemplo: online

  if (queueCount === 0) return null;

  return (
    <div className="card p-6 border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-orange-800 dark:text-orange-300 flex items-center">
          <span className="mr-2">📱</span>
          {isOnline ? 'Sincronizando' : 'Modo Offline'}
        </h3>
        <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-sm font-bold">
          {queueCount}
        </span>
      </div>
      
      <p className="text-orange-700 dark:text-orange-400 text-sm">
        {isOnline 
          ? 'Enviando mensajes pendientes...' 
          : 'Los mensajes se enviarán cuando recuperes la conexión'
        }
      </p>
      
      {isOnline && (
        <button className="w-full mt-3 bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200">
          Forzar Sincronización
        </button>
      )}
    </div>
  );
};
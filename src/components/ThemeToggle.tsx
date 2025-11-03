import { useTheme } from '../hooks/useTheme';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme, mounted } = useTheme();

  // Evitar renderizado hasta que esté montado en el cliente
  if (!mounted) {
    return (
      <div className="relative inline-flex h-8 w-14 items-center rounded-full bg-gray-300">
        <span className="sr-only">Cargando tema...</span>
      </div>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex h-8 w-14 items-center rounded-full bg-gray-300 dark:bg-gray-700 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      aria-label={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
    >
      <span className="sr-only">Toggle theme</span>
      <span
        className={`${
          theme === 'dark' ? 'translate-x-7' : 'translate-x-1'
        } inline-block h-6 w-6 transform rounded-full bg-white dark:bg-yellow-400 transition-all duration-300 flex items-center justify-center shadow-lg`}
      >
        {theme === 'light' ? (
          <span className="text-yellow-500 text-sm">☀️</span>
        ) : (
          <span className="text-gray-900 text-sm">🌙</span>
        )}
      </span>
    </button>
  );
};
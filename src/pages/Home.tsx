import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Formulario Avanzado',
      description: 'Validación en tiempo real con Zod y manejo de errores elegante',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '📱',
      title: 'Modo Offline',
      description: 'Funcionalidad completa sin conexión con cola de mensajes',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: '🔄',
      title: 'Reintentos Inteligentes',
      description: 'Sistema de reintentos con backoff exponencial',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: '📊',
      title: 'Métricas en Tiempo Real',
      description: 'Estadísticas de rendimiento y éxito de envíos',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: '🌙',
      title: 'Modo Oscuro/Claro',
      description: 'Interfaz adaptable a tus preferencias visuales',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: '⚡',
      title: 'Alto Rendimiento',
      description: 'Optimizado para la mejor experiencia de usuario',
      gradient: 'from-teal-500 to-blue-500'
    }
  ];

  const stats = [
    { number: '99%', label: 'Tasa de éxito' },
    { number: '24h', label: 'Respuesta' },
    { number: '500ms', label: 'Latencia promedio' },
    { number: '100%', label: 'Satisfacción' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 dark:bg-grid-slate-800 bg-[size:40px_40px] [mask-image:linear-gradient(transparent_90%,white)]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 mb-8">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Plataforma de Contacto Avanzada
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6">
              Transforma tu
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Experiencia de Contacto
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Descubre un formulario de contacto con validación avanzada, 
              <span className="font-semibold text-slate-700 dark:text-slate-200"> modo offline</span> y 
              <span className="font-semibold text-slate-700 dark:text-slate-200"> métricas en tiempo real</span>
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
              {stats.map((stat,) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg"
              >
                <span className="relative z-10 flex items-center space-x-3">
                  <span>Probar Formulario</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>

              <button className="group border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold py-4 px-8 rounded-2xl transition-all duration-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105">
                <span className="flex items-center space-x-2">
                  <span>📚</span>
                  <span>Ver Documentación</span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-4 h-4 bg-blue-500 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-1/3 right-20 w-6 h-6 bg-purple-500 rounded-full opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-20 w-3 h-3 bg-cyan-500 rounded-full opacity-40 animate-float" style={{ animationDelay: '2s' }}></div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Características <span className="text-blue-600 dark:text-blue-400">Destacadas</span>
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Todo lo que necesitas en un formulario de contacto moderno y profesional
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl hover:shadow-2xl border border-slate-200 dark:border-slate-700 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <span className="text-2xl text-white">{feature.icon}</span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Border */}
                <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r ${feature.gradient} bg-clip-border opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}>
                  <div className="absolute inset-[2px] rounded-3xl bg-white dark:bg-slate-800"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Preview Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 to-blue-900 dark:from-slate-800 dark:to-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-white">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                <span className="text-blue-400">Interfaz</span> Moderna y{' '}
                <span className="text-purple-400">Intuitiva</span>
              </h2>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Experimenta un formulario diseñado con las mejores prácticas de UX, 
                validación en tiempo real y un diseño que se adapta perfectamente 
                a cualquier dispositivo.
              </p>
              
              <div className="space-y-4">
                {[
                  'Validación en tiempo real con Zod',
                  'Diseño responsivo para móviles',
                  'Modo oscuro/claro automático',
                  'Métricas de rendimiento en vivo',
                  'Cola offline inteligente',
                  'Reintentos automáticos con backoff'
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-slate-200">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center space-x-3 bg-white text-slate-900 font-semibold py-4 px-8 rounded-2xl mt-8 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl"
              >
                <span>Probar Demo</span>
                <span className="text-lg">🚀</span>
              </Link>
            </div>

            {/* Preview Card */}
            <div className="relative">
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-700">
                <div className="flex space-x-2 mb-6">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                
                <div className="space-y-4">
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                  <div className="h-20 bg-slate-200 dark:bg-slate-700 rounded"></div>
                  <div className="h-10 bg-blue-600 rounded-xl"></div>
                </div>

                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-purple-500 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-blue-500 rounded-full opacity-20 blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl p-12 border border-blue-200 dark:border-blue-800">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              ¿Listo para <span className="text-blue-600 dark:text-blue-400">transformar</span> tu experiencia?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
              Experimenta todas las características en acción con nuestro formulario 
              de contacto interactivo y profesional.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg flex items-center space-x-3"
              >
                <span>🚀 Comenzar Ahora</span>
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </Link>
              
              <button className="group border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold py-4 px-8 rounded-2xl transition-all duration-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 flex items-center space-x-3">
                <span>📖</span>
                <span>Leer Documentación</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-6 mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
              {['TypeScript', 'React 18', 'Tailwind CSS', 'Zod Validation'].map((tech) => (
                <div key={tech} className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-sm font-medium">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
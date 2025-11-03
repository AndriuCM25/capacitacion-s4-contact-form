import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { StatsPanel } from '../components/StatsPanel';
import { OfflineQueue } from '../components/OfflineQueue';
import { useTheme } from '../hooks/useTheme';

const schema = z.object({
  name: z.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(50, 'El nombre no puede exceder 50 caracteres'),
  email: z.string()
    .email('Ingresa un email válido'),
  subject: z.string()
    .min(3, 'El asunto debe tener al menos 3 caracteres')
    .max(100, 'El asunto no puede exceder 100 caracteres'),
  message: z.string()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
    .max(2000, 'El mensaje no puede exceder 2000 caracteres'),
  budget: z.string().optional(),
  consent: z.boolean().refine(val => val === true, 'Debes aceptar la política de privacidad')
});

type FormData = z.infer<typeof schema>;

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [characterCount, setCharacterCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const {} = useTheme();

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isDirty, isValid }, 
    reset,
    watch 
  } = useForm<FormData>({ 
    resolver: zodResolver(schema),
    mode: 'onChange'
  });

  const messageValue = watch('message', '');
  useEffect(() => {
    setCharacterCount(messageValue.length);
  }, [messageValue]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const onSubmit = async () => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          const random = Math.random();
          if (random < 0.7) {
            resolve('success');
          } else if (random < 0.8) {
            reject(new Error('Timeout del servidor'));
          } else if (random < 0.9) {
            reject(new Error('Error interno del servidor'));
          } else {
            reject(new Error('Servicio no disponible'));
          }
        }, 1500);
      });

      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.log('Error simulado:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const features = [
    {
      icon: '⚡',
      title: 'Validación en Tiempo Real',
      description: 'Feedback inmediato mientras escribes',
      delay: '100ms'
    },
    {
      icon: '📱',
      title: 'Diseño Responsivo',
      description: 'Funciona perfecto en todos los dispositivos',
      delay: '200ms'
    },
    {
      icon: '🛡️',
      title: 'Privacidad Garantizada',
      description: 'Tus datos están seguros con nosotros',
      delay: '300ms'
    },
    {
      icon: '🚀',
      title: 'Respuesta Rápida',
      description: 'Te contestaremos en menos de 24 horas',
      delay: '400ms'
    }
  ];

  const contactMethods = [
    {
      icon: '📞',
      title: 'Teléfono',
      value: '+1 (555) 123-4567',
      description: 'Lun-Vie: 9:00 - 18:00',
      gradient: 'from-blue-500 to-cyan-500',
      delay: '500ms'
    },
    {
      icon: '✉️',
      title: 'Email',
      value: 'hola@capacitacions4.com',
      description: 'Respuesta en 24 horas',
      gradient: 'from-green-500 to-emerald-500',
      delay: '600ms'
    },
    {
      icon: '🕒',
      title: 'Horario',
      value: 'Lun-Vie: 9:00 - 18:00',
      description: 'Horario local',
      gradient: 'from-purple-500 to-pink-500',
      delay: '700ms'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 transition-all duration-1000">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 dark:bg-blue-800 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 dark:bg-purple-800 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-200 dark:bg-cyan-800 rounded-full blur-3xl opacity-20 animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className={`text-center mb-20 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Animated Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl mb-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <span className="text-3xl text-white relative z-10 transform group-hover:scale-110 transition-transform duration-500">📧</span>
            <div className="absolute inset-0 border-2 border-white/20 rounded-3xl transform group-hover:scale-110 transition-transform duration-500"></div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6">
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Contáctanos
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            ¿Tienes un <span className="font-semibold text-slate-700 dark:text-slate-200">proyecto en mente</span>? 
            Hablemos sobre cómo podemos hacerlo realidad juntos.
          </p>

          {/* Animated Divider */}
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-8 transform transition-all duration-1000 delay-300 opacity-0 animate-slide-in"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {/* Sidebar - Información */}
          <div className="lg:col-span-1 space-y-8">
            {/* Stats Panel */}
            <div className={`transition-all duration-700 delay-200 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <StatsPanel />
            </div>

            {/* Offline Queue */}
            <div className={`transition-all duration-700 delay-300 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <OfflineQueue />
            </div>

            {/* Features */}
            <div className={`bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-slate-200/50 dark:border-slate-700/50 transition-all duration-700 delay-400 transform ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center">
                <span className="mr-2">✨</span>
                ¿Por qué elegirnos?
              </h3>
              <div className="space-y-4">
                {features.map((feature) => (
                  <div 
                    key={feature.title} 
                    className="flex items-start space-x-3 group p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all duration-300"
                    style={{ animationDelay: feature.delay }}
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mt-1 shadow-sm">
                      <span className="text-lg">{feature.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 dark:text-white text-sm">
                        {feature.title}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content - Formulario */}
          <div className="lg:col-span-2">
            <div className={`bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-slate-200/50 dark:border-slate-700/50 transition-all duration-700 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              
              {/* Alertas Animadas */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-l-4 border-green-500 rounded-xl font-medium animate-in slide-in-from-left duration-500">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-lg">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-green-900 dark:text-green-300">¡Mensaje enviado!</h4>
                      <p className="text-green-700 dark:text-green-400 text-sm">Te contactaremos dentro de las próximas 24 horas.</p>
                    </div>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 border-l-4 border-red-500 rounded-xl font-medium animate-in slide-in-from-left duration-500">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-lg">✗</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-900 dark:text-red-300">Error al enviar</h4>
                      <p className="text-red-700 dark:text-red-400 text-sm">Por favor, intenta nuevamente en unos momentos.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Formulario */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Campo Nombre */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Nombre completo *
                    </label>
                    <div className="relative">
                      <input
                        id="name"
                        type="text"
                        {...register('name')}
                        className="w-full px-4 py-3 bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 shadow-sm"
                        placeholder="Tu nombre completo"
                      />
                      {errors.name && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <span className="text-red-500 text-lg">⚠️</span>
                        </div>
                      )}
                    </div>
                    {errors.name && (
                      <p className="text-red-500 text-sm animate-pulse">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Campo Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Email *
                    </label>
                    <div className="relative">
                      <input
                        id="email"
                        type="email"
                        {...register('email')}
                        className="w-full px-4 py-3 bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 shadow-sm"
                        placeholder="tu.email@ejemplo.com"
                      />
                      {errors.email && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <span className="text-red-500 text-lg">⚠️</span>
                        </div>
                      )}
                    </div>
                    {errors.email && (
                      <p className="text-red-500 text-sm animate-pulse">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Campo Asunto */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Asunto *
                  </label>
                  <div className="relative">
                    <input
                      id="subject"
                      type="text"
                      {...register('subject')}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 shadow-sm"
                      placeholder="¿Sobre qué quieres hablar?"
                    />
                    {errors.subject && (
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <span className="text-red-500 text-lg">⚠️</span>
                      </div>
                    )}
                  </div>
                  {errors.subject && (
                    <p className="text-red-500 text-sm animate-pulse">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                {/* Campo Mensaje */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Mensaje *
                    </label>
                    <span className={`text-sm font-medium transition-colors duration-300 ${
                      characterCount > 1900 ? 'text-red-500 animate-pulse' : 
                      characterCount > 1500 ? 'text-orange-500' : 'text-slate-500 dark:text-slate-400'
                    }`}>
                      {characterCount}/2000
                    </span>
                  </div>
                  <div className="relative">
                    <textarea
                      id="message"
                      rows={6}
                      {...register('message')}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 shadow-sm resize-none"
                      placeholder="Describe tu proyecto, ideas o consulta..."
                      maxLength={2000}
                    />
                    {errors.message && (
                      <div className="absolute right-3 top-3">
                        <span className="text-red-500 text-lg">⚠️</span>
                      </div>
                    )}
                  </div>
                  {errors.message && (
                    <p className="text-red-500 text-sm animate-pulse">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Campo Presupuesto */}
                <div className="space-y-2">
                  <label htmlFor="budget" className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Presupuesto estimado <span className="text-slate-500 text-sm font-normal">(opcional)</span>
                  </label>
                  <input
                    id="budget"
                    type="text"
                    {...register('budget')}
                    className="w-full px-4 py-3 bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 transition-all duration-300 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 shadow-sm"
                    placeholder="Ej: $1,000 - $5,000 USD"
                  />
                </div>

                {/* Consentimiento */}
                <div className="space-y-3">
                  <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200 dark:border-blue-800 transition-all duration-300 hover:shadow-md">
                    <input
                      id="consent"
                      type="checkbox"
                      {...register('consent')}
                      className="mt-1 h-5 w-5 text-blue-600 focus:ring-blue-500 border-slate-300 rounded transition-all duration-200 focus:scale-110"
                    />
                    <label htmlFor="consent" className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex-1">
                      Acepto la <span className="font-semibold text-blue-600 dark:text-blue-400">política de privacidad</span> y el tratamiento de mis datos personales 
                      para los fines relacionados con esta consulta. Prometemos no compartir 
                      tu información con terceros.
                    </label>
                  </div>
                  {errors.consent && (
                    <p className="text-red-500 text-sm animate-pulse flex items-center space-x-2">
                      <span>⚠️</span>
                      <span>{errors.consent.message}</span>
                    </p>
                  )}
                </div>

                {/* Botón de envío */}
                <button
                  type="submit"
                  disabled={isSubmitting || !isDirty || !isValid}
                  className="w-full group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none overflow-hidden"
                >
                  {/* Efecto de fondo animado */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Contenido del botón */}
                  <span className="relative z-10 flex items-center justify-center space-x-3">
                    {isSubmitting ? (
                      <>
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-lg">Procesando...</span>
                      </>
                    ) : (
                      <>
                        <span className="text-xl">📨</span>
                        <span className="text-lg">Enviar Mensaje</span>
                        <span className="transform group-hover:translate-x-2 transition-transform duration-300 text-xl">→</span>
                      </>
                    )}
                  </span>

                  {/* Efecto de brillo */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </button>

                {/* Información adicional */}
                <p className="text-center text-sm text-slate-500 dark:text-slate-400 pt-6 border-t border-slate-200 dark:border-slate-700">
                  Todos los campos marcados con * son obligatorios. 
                  <br className="sm:hidden" />
                  <span className="font-semibold text-slate-600 dark:text-slate-300">Respuesta garantizada en 24 horas.</span>
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Contact Methods Section */}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {contactMethods.map((method) => (
            <div 
              key={method.title}
              className={`bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/50 dark:border-slate-700/50 transition-all duration-700 hover:scale-105 hover:shadow-2xl group cursor-pointer transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ animationDelay: method.delay }}
            >
              {/* Icono con gradiente */}
              <div className={`w-16 h-16 bg-gradient-to-br ${method.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                <span className="text-2xl text-white">{method.icon}</span>
              </div>

              {/* Contenido */}
              <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">
                {method.title}
              </h3>
              <p className="text-slate-700 dark:text-slate-300 font-semibold mb-2 text-base">
                {method.value}
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                {method.description}
              </p>

              {/* Efecto de borde al hover */}
              <div className={`absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r ${method.gradient} bg-clip-border opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}>
                <div className="absolute inset-[2px] rounded-3xl bg-white dark:bg-slate-800"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
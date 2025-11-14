import { Hand, Brain, Activity } from 'lucide-react';

function ServicesSection() {
  const services = [
    {
      icon: <Hand className="w-12 h-12" />,
      title: "Motricidad Fina",
      description: "Ejercicios interactivos de coordinación óculo-manual, precisión y destreza digital mediante juegos terapéuticos especializados.",
      features: [
        "Juegos interactivos táctiles",
        "Ejercicios de coordinación",
        "Actividades de precisión",
        "Seguimiento de progreso"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "Cognición",
      description: "Rehabilitación cognitiva integral con ejercicios de memoria, atención, funciones ejecutivas y procesamiento del lenguaje.",
      features: [
        "Ejercicios de memoria",
        "Actividades de atención",
        "Funciones ejecutivas",
        "Procesamiento del lenguaje"
      ],
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: <Activity className="w-12 h-12" />,
      title: "Motricidad Gruesa",
      description: "Terapia física supervisada para rehabilitación de equilibrio, coordinación corporal y funciones motoras generales.",
      features: [
        "Supervisión profesional",
        "Ejercicios de equilibrio",
        "Coordinación corporal",
        "Rehabilitación física integral"
      ],
      color: "from-blue-500 to-blue-600"
    }
  ];

  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título de sección */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Servicios de Rehabilitación
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-orange-500 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Nuestro programa integral combina tres módulos especializados de neurorehabilitación 
            post-ACV, diseñados para atender diferentes áreas de recuperación funcional.
          </p>
        </div>

        {/* Grid de servicios */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div key={index} className="bg-rose-50 rounded-xl p-8 hover:shadow-xl transition-shadow">
              {/* Icono con gradiente */}
              <div className={`bg-gradient-to-br ${service.color} w-20 h-20 rounded-xl flex items-center justify-center text-white mb-6`}>
                {service.icon}
              </div>
              
              {/* Título del servicio */}
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                {service.title}
              </h3>
              
              {/* Descripción */}
              <p className="text-slate-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              {/* Lista de características */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-slate-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Banner de plataforma digital */}
        <div className="bg-gradient-to-r from-blue-600 to-orange-500 rounded-xl p-8 md:p-12 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Plataforma Digital en Desarrollo
          </h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto opacity-90">
            Estamos desarrollando <strong>Alas MZ</strong>, nuestra plataforma web de apoyo terapéutico 
            que complementará la atención presencial con herramientas digitales accesibles.
          </p>
          <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg">
            <p className="text-sm font-semibold">Próximamente disponible para pacientes y profesionales</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

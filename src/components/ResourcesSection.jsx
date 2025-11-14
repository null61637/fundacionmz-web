import { BookOpen, Download, ArrowRight } from 'lucide-react';

function ResourcesSection  () {
  // Array de recursos con estructura consistente
  // TODO: Reemplazar con contenido real cuando esté disponible
  const resources = [
    {
      title: "Guía Básica Post-ACV para Familias",
      description: "Todo lo que necesitas saber sobre los primeros pasos después de un ACV. Información esencial para cuidadores y familiares.",
      category: "Guía Práctica",
      readTime: "15 min lectura",
      downloadable: true
    },
    {
      title: "Ejercicios de Apoyo en Casa",
      description: "Rutinas seguras y efectivas para realizar en el hogar bajo supervisión. Complementa la terapia profesional.",
      category: "Ejercicios",
      readTime: "10 min lectura",
      downloadable: true
    },
    {
      title: "Cómo Crear un Ambiente Seguro",
      description: "Adaptaciones del hogar para prevenir caídas y facilitar la movilidad. Consejos prácticos de seguridad.",
      category: "Prevención",
      readTime: "8 min lectura",
      downloadable: false
    }
  ];

  return (
    <section id="recursos" className="py-20 bg-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título de sección */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Recursos para Familias
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-orange-500 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Material educativo y guías prácticas para apoyar el proceso de rehabilitación 
            desde casa. Herramientas diseñadas para cuidadores y familiares.
          </p>
        </div>

        {/* Grid de recursos */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {resources.map((resource, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              
              {/* Header del card con icono */}
              <div className="bg-gradient-to-r from-blue-500 to-orange-500 p-6 text-white">
                <BookOpen className="w-12 h-12 mb-4" />
                <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
                  {resource.category}
                </span>
              </div>
              
              {/* Contenido del card */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  {resource.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {resource.description}
                </p>
                
                {/* Footer del card con tiempo de lectura y botón */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <span className="text-sm text-slate-500">{resource.readTime}</span>
                  <button className="text-blue-600 hover:text-blue-700 font-semibold flex items-center space-x-1 transition-colors">
                    {resource.downloadable ? (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Descargar</span>
                      </>
                    ) : (
                      <>
                        <ArrowRight className="w-4 h-4" />
                        <span>Leer más</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA para próximos recursos */}
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-3">
            ¿Buscas más información?
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Estamos constantemente actualizando nuestra biblioteca de recursos. 
            Suscríbete para recibir nuevo contenido educativo directamente en tu correo.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Suscribirme
          </button>
        </div>
      </div>
    </section>
  );
};
export default ResourcesSection;
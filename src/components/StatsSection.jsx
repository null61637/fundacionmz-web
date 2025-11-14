import { Users, TrendingUp, Target, Heart } from 'lucide-react';

function StatsSection() {
    const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      number: "150+",
      label: "Pacientes Atendidos",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      number: "85%",
      label: "Mejora Promedio",
      color: "bg-orange-100 text-orange-600"
    },
    {
      icon: <Target className="w-8 h-8" />,
      number: "3",
      label: "Módulos de Rehabilitación",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      number: "95%",
      label: "Satisfacción Familiar",
      color: "bg-orange-100 text-orange-600"
    }
  ];
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              {/* Icono circular con color específico */}
              <div className={`${s.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                {s.icon}
              </div>
              {/* Número destacado */}
              <div className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                {s.number}
              </div>
              {/* Etiqueta descriptiva */}
              <div className="text-sm md:text-base text-slate-600">
                {s.label}
              </div>
            </div>
          ))}
        </div> 
      </div>
    </section>
  );
}

export default StatsSection;

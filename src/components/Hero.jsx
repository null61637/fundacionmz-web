import { ArrowRight, Heart } from 'lucide-react';
import fundacionImg from '../assets/fundacionmz.png';

function Hero() {
  return (
    <section className="pt-20 bg-gradient-to-br from-rose-50 via-orange-50 to-blue-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">

        
          <div className="space-y-6">
            {/* Badge informativo */}
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              Centro de Neurorehabilitación Post-ACV
            </div>
            
            {/* Título principal con lema institucional */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
              Recuperar, Aprender, <span className="text-blue-600">Avanzar</span>
            </h1>
            
            {/* Descripción breve de la fundación */}
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Centro integral de neurorehabilitación que combina atención presencial profesional 
              con tecnología de apoyo digital para la recuperación post-ACV.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                <span>Conocer Servicios</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white hover:bg-slate-50 text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-semibold transition-colors">
                Contactar
              </button>
            </div>
          </div>
          <div className="relative">
            <img src={fundacionImg} alt="Imagen del Centro de Rehabilitación de la Fundación MZ" className="rounded-2xl shadow-2xl aspect-square w-full h-full object-cover" />
            {/* Decoración - círculos de fondo */}

          </div>
        </div>
      </div>
    </section>
  );
};




export default Hero;

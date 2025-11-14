import { Heart, Phone, Mail, MapPin } from 'lucide-react';

function Footer () {
  return (
    <footer className="bg-slate-800 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid principal del footer */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          
          {/* Columna 1: Información de la fundación */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-orange-400 rounded-lg flex items-center justify-center">
                <Heart className="text-white w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">FUNDACIÓN MZ</h3>
                <p className="text-sm text-slate-400">Alas MZ - Manos que Sanan</p>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">
              Centro integral de neurorehabilitación post-ACV que combina atención profesional 
              con tecnología de apoyo digital.
            </p>
            <p className="text-sm text-slate-500 italic">
              Recuperar, Aprender, Avanzar
            </p>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#inicio" className="text-slate-400 hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#sobre" className="text-slate-400 hover:text-white transition-colors">Sobre Nosotros</a></li>
              <li><a href="#servicios" className="text-slate-400 hover:text-white transition-colors">Servicios</a></li>
              <li><a href="#recursos" className="text-slate-400 hover:text-white transition-colors">Recursos</a></li>
              <li><a href="#contacto" className="text-slate-400 hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Columna 3: Información de contacto */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400">+54 (387) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400">info@fundacionmz.org</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400">Salta, Argentina</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-slate-400 text-sm">
              © 2025 Fundación MZ. Todos los derechos reservados.
            </p>
            {/* Enlaces legales */}
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Política de Privacidad</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Términos de Uso</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

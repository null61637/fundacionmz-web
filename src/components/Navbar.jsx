import { Link, NavLink } from "react-router-dom";
import { Heart } from 'lucide-react';

function Navbar() {


  
  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50"> 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> 
        <div className="flex justify-between items-center h-20">
          <div className="flex justify-between items-center h-20"> 
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-orange-400 rounded-lg flex items-center justify-center">
              <Heart className="text-white w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">FUNDACIÓN MZ</h1>
              <p className="text-xs text-slate-600">Alas MZ - Manos que Sanan</p>
            </div>
          </div>  
          <div className="space-x-6">
            <NavLink to="/" className="hover:text-gray-200">Inicio</NavLink>
            <NavLink to="/services" className="hover:text-gray-200">Servicios</NavLink>
            <NavLink to="/contact" className="hover:text-gray-200">Contacto</NavLink>
          </div>
        </div>  
      </div>
    </nav>
  );
}

export default Navbar;

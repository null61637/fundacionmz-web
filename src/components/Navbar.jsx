import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="text-2xl font-bold">
          Fundación MZ
        </Link>
        <div className="space-x-6">
          <NavLink to="/" className="hover:text-gray-200">Inicio</NavLink>
          <NavLink to="/services" className="hover:text-gray-200">Servicios</NavLink>
          <NavLink to="/contact" className="hover:text-gray-200">Contacto</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

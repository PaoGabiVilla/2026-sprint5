// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-4">
        <Link to="/" className="text-xl font-black tracking-tight hover:text-blue-200 transition">
          💰 Administrador de gastos
        </Link>
        <div className="flex items-center gap-6">
          
          {/* Botón Agregar */}
          <Link 
            to="/suscripciones/create" 
            className="bg-white text-blue-700 font-bold px-5 py-2 rounded-full shadow-sm hover:bg-blue-50 hover:shadow transition-all duration-300"
          >
            + Agregar
          </Link>
        </div>
      </div>
    </nav>
  );
}
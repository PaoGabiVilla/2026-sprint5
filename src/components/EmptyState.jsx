// src/components/EmptyState.jsx
import { Link } from 'react-router-dom';

export default function EmptyState() {
return (
    <div className="text-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100 mt-10">
        <p className="text-gray-500 text-lg mb-6">No tienes suscripciones registradas. ¡Organiza tus gastos!</p>
        <Link to="/suscripciones/create" className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition-all shadow-md">
            + Agregar mi primera suscripción
        </Link>
    </div>
);
}
// src/components/SuscripcionesHeader.jsx
export default function SuscripcionesHeader({ monto, cantidad }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-gray-200 pb-4 gap-4">
      <h2 className="text-3xl font-extrabold text-gray-800">Mis Suscripciones Activas</h2>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <span className="bg-green-100 text-green-800 font-bold px-4 py-2 rounded-full text-sm shadow-sm border border-green-200">
          Monto a pagar: ${monto}
        </span>
        
        <span className="bg-blue-100 text-blue-800 font-bold px-4 py-2 rounded-full text-sm shadow-sm border border-blue-200 flex items-center justify-center">
          {cantidad} {cantidad === 1 ? 'total' : 'Suscripciones'}
        </span>
      </div>
    </div>
  );
}
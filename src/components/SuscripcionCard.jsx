// ==========================
// IMPORTACIONES
// ==========================
import { Link } from 'react-router-dom';


// ==========================
// COMPONENTE PRINCIPAL
// ==========================
export default function SuscripcionCard({ item }) {
  return (

    // ==========================
    // CONTENEDOR PRINCIPAL (TARJETA)
    // ==========================
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 border border-gray-100 flex flex-col justify-between transition-all duration-300">
      

      {/* ==========================
          SECCIÓN SUPERIOR (INFO)
      ========================== */}
      <div>

        {/* -------- CATEGORÍA -------- */}
        <div className="flex justify-between items-start">

          <h2 className="text-3xl font-black text-gray-800">
            {item.nombre}
          </h2>

          <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
            {item.categoria}
          </span>

        </div>

        {/* -------- FECHA DE PAGO -------- */}
        <p className="text-gray-500 text-sm mt-2 flex items-center gap-1">
          📅 Se paga el: 
          <span className="font-semibold text-gray-700">
            {item.fechaDePago}
          </span>
        </p>

      </div>


      {/* ==========================
          SECCIÓN INFERIOR (PRECIO + BOTÓN)
      ========================== */}
      <div className="mt-6 flex items-center justify-between">

        {/* -------- PRECIO -------- */}
        <span className="text-2xl font-black text-gray-900">
          ${Number(item.precio).toLocaleString('es-AR')}
        </span>

        {/* -------- BOTÓN VER DETALLE -------- */}
        <Link
          to={`/suscripciones/${item.id}`}
          className="text-sm font-semibold bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 hover:shadow-md transition-all duration-300"
        >
          Ver Detalle
        </Link>

      </div>

    </div>
  );
}
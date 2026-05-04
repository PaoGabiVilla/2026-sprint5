// ==========================
// IMPORTACIONES
// ==========================
import { useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { SuscripcionesContext } from '../context/SuscripcionesContext';
import Swal from 'sweetalert2';


// ==========================
// COMPONENTE PRINCIPAL
// ==========================
export default function SuscripcionDetail() {

    // ==========================
    // HOOKS (DATOS Y NAVEGACIÓN)
    // ==========================
    
    const { id } = useParams(); // Obtiene el ID desde la URL
    const navigate = useNavigate(); // Permite redireccionar
    const { suscripciones, deleteSuscripcion } = useContext(SuscripcionesContext); // Datos globales


    // ==========================
    // BUSCAR LA SUSCRIPCIÓN
    // ==========================
    
    const sub = suscripciones.find((item) => item.id === id);

    
    // ==========================
    // VALIDACIÓN (SI NO EXISTE)
    // ==========================
    
    if (!sub) {
        return (
            <p className="text-center mt-10 text-xl">
                Suscripción no encontrada 😢
            </p>
        );
    }


    // ==========================
    // FUNCIÓN ELIMINAR
    // ==========================
    
    const handleDelete = () => {
        Swal.fire({
            title: '¿Estás seguro?',
            text: `Vas a eliminar el registro de ${sub.nombre}`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            
            if (result.isConfirmed) {
                deleteSuscripcion(id); // Borra desde el contexto
                
                Swal.fire(
                    '¡Eliminado!',
                    'La suscripción ha sido borrada.',
                    'success'
                );

                navigate('/suscripciones'); // Redirige a la lista
            }
        });
    };


    // ==========================
    // RENDER (VISTA)
    // ==========================
    
    return (
        <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow-md border border-gray-200 mt-10">


            {/* ==========================
                ENCABEZADO (NOMBRE + CATEGORÍA)
            ========================== */}
            <div className="flex justify-between items-center mb-6">
                
                <h2 className="text-3xl font-black text-gray-800">
                    {sub.nombre}
                </h2>

                <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                    {sub.categoria}
                </span>

            </div>


            {/* ==========================
                INFORMACIÓN (PRECIO + FECHA)
            ========================== */}
            <div className="mb-8">

                <p className="text-gray-600 text-lg">
                    Costo mensual: 
                    <span className="font-bold text-gray-900">
                        ${Number(sub.precio).toLocaleString('es-AR')}
                    </span>
                </p>

                <p className="text-gray-600 text-lg">
                    Día de cobro: 
                    <span className="font-bold text-gray-900">
                        {sub.fechaDePago}
                    </span>
                </p>

            </div>


            {/* ==========================
                ACCIONES (BOTONES)
            ========================== */}
            <div className="flex gap-4">

                {/* -------- BOTÓN EDITAR -------- */}
                <Link 
                    to={`/suscripciones/${id}/edit`} 
                    className="flex-1 bg-yellow-400 text-yellow-900 text-center py-2 rounded font-bold hover:bg-yellow-300 transition"
                >
                    ✏️ Editar
                </Link>
                

                {/* -------- BOTÓN ELIMINAR -------- */}
                <button 
                    onClick={handleDelete}
                    className="flex-1 bg-red-600 text-white py-2 rounded font-bold hover:bg-red-500 transition"
                >
                    🗑️ Eliminar
                </button>

            </div>

        </div>
    );
}
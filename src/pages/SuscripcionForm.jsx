// src/pages/SuscripcionForm.jsx

// ==========================================
// 1. IMPORTACIONES
// ==========================================
import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SuscripcionesContext } from '../context/SuscripcionesContext';
import { toast } from 'react-toastify';
import { CATEGORIAS_SUSCRIPCION } from '../utils/constants';

// ==========================================
// 2. CONSTANTES GLOBALES
// ==========================================
// Extraemos el estado inicial para no repetir código al limpiar el formulario
const initialState = {
    nombre: '',
    precio: '',
    categoria: '',
    fechaDePago: ''
};

// ==========================================
// 3. COMPONENTE PRINCIPAL (CONFIGURACIÓN)
// ==========================================
export default function SuscripcionForm() {
    // --- A. Hooks de Enrutamiento y Contexto ---
    const { id } = useParams(); // Obtiene el ID de la URL si existe (Modo Edición)
    const navigate = useNavigate(); // Permite redireccionar a otras rutas
    const { suscripciones, addSuscripcion, updateSuscripcion } = useContext(SuscripcionesContext);

    // --- B. Estado Local ---
    const [formData, setFormData] = useState(initialState);

    // --- C. Efectos Secundarios ---
    // Se ejecuta cuando el componente se carga o cuando cambia el ID de la URL
    useEffect(() => {
        if (id) {
            // Si hay un ID, buscamos la suscripción y precargamos los datos
            const subAEditar = suscripciones.find((sub) => sub.id === id);
            if (subAEditar) setFormData(subAEditar);
        } else {
            // Si no hay ID, estamos creando una nueva, así que limpiamos el formulario
            setFormData(initialState); 
        }
    }, [id, suscripciones]);

    // ==========================================================
    // 4. FUNCIONES MANEJADORAS (HANDLERS) - ACCIONES DEL USUARIO
    // ==========================================================

    // Captura los cambios en los inputs y actualiza el estado en tiempo real
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Gestiona el envío del formulario al hacer clic en el botón
    const handleSubmit = async (e) => {
        e.preventDefault(); // Evita que la página se recargue por defecto

        // --- Validación de datos ---
        if (!formData.nombre || !formData.precio || !formData.categoria) {
            toast.error('Por favor, completa todos los campos obligatorios.');
            return;
        }
        if (Number(formData.precio) <= 0) {
            toast.warning('El precio debe ser mayor a 0.');
            return;
        }
        if (Number(formData.fechaDePago) < 1 || Number(formData.fechaDePago) > 30) {
            toast.warning('El día de pago debe estar entre 1 y 30.');
            return;
        }

        // --- Lógica de guardado (POST o PUT) ---
        if (id) {
            // Si tenemos ID, actualizamos el registro existente
            await updateSuscripcion(id, formData);
            toast.success('¡Suscripción actualizada con éxito!');
        } else {
            // Si no tenemos ID, creamos un registro nuevo
            await addSuscripcion(formData);
            toast.success('¡Suscripción creada con éxito!');
        }

        // --- Redirección ---
        navigate('/suscripciones'); // Volvemos a la lista general
    };

    // ==========================================
    // 5. RENDERIZADO (INTERFAZ DE USUARIO / JSX)
    // ==========================================
    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md border border-gray-200 mt-10">
            {/* Título dinámico según estemos creando o editando */}
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
                {id ? '✏️ Editar Suscripción' : '➕ Nueva Suscripción'}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                
                {/* --- Campo: Nombre --- */}
                <div>
                    <label className="block text-sm font-bold text-gray-700">Nombre del Servicio</label>
                    <input 
                        type="text" 
                        name="nombre" 
                        value={formData.nombre} 
                        onChange={handleChange}
                        className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ej: Netflix"
                    />
                </div>

                {/* --- Campo: Precio --- */}
                <div>
                    <label className="block text-sm font-bold text-gray-700">Precio Mensual ($)</label>
                    <input 
                        type="number" 
                        name="precio" 
                        value={formData.precio} 
                        onChange={handleChange}
                        className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ej: 15000"
                    />
                </div>

                {/* --- Campo: Categoría --- */}
                <div>
                    <label className="block text-sm font-bold text-gray-700">Categoría</label>
                    <select 
                        name="categoria" 
                        value={formData.categoria} 
                        onChange={handleChange}
                        className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Selecciona una...</option>
                        {/* Renderizado dinámico del array de opciones */}
                        {CATEGORIAS_SUSCRIPCION.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                {/* --- Campo: Día de Pago --- */}
                <div>
                    <label className="block text-sm font-bold text-gray-700">Día de Pago</label>
                    <input 
                        type="number"
                        name="fechaDePago"
                        value={formData.fechaDePago}
                        onChange={handleChange}
                        min="1"
                        max="30"
                        className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ej: 10"
                    />
                </div>

                {/* --- Botón de Enviar (Dinámico) --- */}
                <button 
                    type="submit"
                    className="mt-4 bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-500 transition"
                >
                    {id ? 'Guardar Cambios' : 'Crear Suscripción'}
                </button>
            </form>
        </div>
    );
}
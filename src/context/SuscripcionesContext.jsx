// src/context/SuscripcionesContext.jsx
import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// 1. Creamos el contexto
export const SuscripcionesContext = createContext();

// 2. Creamos el Provider (el componente que envolverá a nuestra app)
export const SuscripcionesProvider = ({ children }) => {
    const [suscripciones, setSuscripciones] = useState([]);
    const [loading, setLoading] = useState(true);

  const API_URL = 'https://69e9270255d62f34797a4b29.mockapi.io/suscripciones';

  // Función para traer todas las suscripciones (GET)
    const fetchSuscripciones = async () => {
    try {
        const response = await axios.get(API_URL);
        setSuscripciones(response.data);
    } catch (error) {
        console.error("Error al cargar los datos:", error);
    } finally {
        setLoading(false);
    }
};

  // El useEffect ejecuta la función GET apenas carga la aplicación
    useEffect(() => {
        fetchSuscripciones();
    }, []);

    // Función para eliminar una suscripción (DELETE)
    const deleteSuscripcion = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            // Actualizamos el estado local para reflejar el cambio sin recargar la página
            setSuscripciones(suscripciones.filter(sub => sub.id !== id));
        } catch (error) {
            console.error("Error al eliminar la suscripción:", error);
        }
    };

    // Función para crear (POST)
    const addSuscripcion = async (nuevaSuscripcion) => {
        try {
            const response = await axios.post(API_URL, nuevaSuscripcion);
            setSuscripciones([...suscripciones, response.data]);
        } catch (error) {
            console.error("Error al crear:", error);
    }
    };

  // Función para editar (PUT)
    const updateSuscripcion = async (id, suscripcionActualizada) => {
        try {
            const response = await axios.put(`${API_URL}/${id}`, suscripcionActualizada);
            // Actualizamos el estado reemplazando el elemento viejo por el nuevo
            setSuscripciones(
            suscripciones.map((sub) => (sub.id === id ? response.data : sub))
        );
        } catch (error) {
            console.error("Error al actualizar:", error);
        }
    };   
  // 3. Retornamos el Provider con los valores que queremos compartir
    
    return (
    <SuscripcionesContext.Provider 
    value={{ 
        suscripciones, 
        loading, 
        fetchSuscripciones, 
        deleteSuscripcion, 
        addSuscripcion, 
        updateSuscripcion    
    }}
    >
        {children}
    </SuscripcionesContext.Provider>
    );
    
};
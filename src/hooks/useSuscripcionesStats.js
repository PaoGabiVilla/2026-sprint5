// src/hooks/useSuscripcionesStats.js
export const useSuscripcionesStats = (suscripciones) => {
  // Calculamos el monto total
  const montoTotal = suscripciones.reduce((total, sub) => total + (Number(sub.precio) || 0), 0);
  
  // Formateamos a moneda argentina
  const montoFormateado = montoTotal.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return {
    montoFormateado,
    cantidad: suscripciones.length
  };
};
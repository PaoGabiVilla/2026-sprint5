// src/pages/SuscripcionesList.jsx
import { useContext } from 'react';
import { SuscripcionesContext } from '../context/SuscripcionesContext';
import { useSuscripcionesStats } from '../hooks/useSuscripcionesStats';

import Loader from '../components/Loader';
import SuscripcionesHeader from '../components/SuscripcionesHeader';
import EmptyState from '../components/EmptyState';
import SuscripcionCard from '../components/SuscripcionCard';

export default function SuscripcionesList() {
  const { suscripciones, loading } = useContext(SuscripcionesContext);
  const { montoFormateado, cantidad } = useSuscripcionesStats(suscripciones);

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      <SuscripcionesHeader monto={montoFormateado} cantidad={cantidad} />
      
      {cantidad === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {suscripciones.map((sub) => (
            <SuscripcionCard key={sub.id} item={sub} />
          ))}
        </div>
      )}
    </div>
  );
}
// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css'; // Aquí están cargando los estilos de Tailwind
import { SuscripcionesProvider } from './context/SuscripcionesContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SuscripcionesProvider>
        <App />
      </SuscripcionesProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
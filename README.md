# 📊 Gestor de Suscripciones

Una aplicación web desarrollada en **React** para gestionar, controlar y visualizar el gasto mensual en suscripciones (servicios, gimnasio, internet, etc.).

## 🚀 Características Principales

* **Dashboard Estadístico:** Visualización en tiempo real del total de suscripciones activas y el monto total a pagar mensual formateado a moneda local.
* **Gestión Completa (CRUD):** Creación, lectura, edición y eliminación de suscripciones.
* **Formularios Controlados:** Validaciones de datos y manejo de estados dinámicos.
* **Diseño Responsivo:** Interfaz construida con Tailwind CSS, adaptable a dispositivos móviles y escritorio.
* **Alertas Visuales:** Integración de `react-toastify` para notificaciones de éxito y errores.
* **Persistencia de Datos:** Consumo de una API REST simulada usando MockAPI.

## 🛠️ Tecnologías y Herramientas

* **Frontend:** React (con Vite)
* **Enrutamiento:** React Router Dom v6
* **Estilos:** Tailwind CSS
* **Manejo de Estado Global:** React Context API
* **Backend / Base de Datos:** MockAPI
* **Despliegue:** Netlify

## 📁 Estructura del Proyecto (Arquitectura Modular)

El proyecto está estructurado priorizando la **Separación de Responsabilidades**, dividiendo la lógica de negocio, las constantes estáticas y la interfaz de usuario:

📦 src
 ┣ 📂 components       # Micro-componentes visuales reutilizables
 │ ┣ 📜 EmptyState.jsx       # Vista cuando no hay datos
 │ ┣ 📜 Loader.jsx           # Animación de carga
 │ ┣ 📜 SuscripcionCard.jsx  # Tarjeta individual de suscripción
 │ ┗ 📜 SuscripcionesHeader.jsx # Encabezado con estadísticas
 ┣ 📂 context          # Estado global de la aplicación
 │ ┗ 📜 SuscripcionesContext.jsx
 ┣ 📂 hooks            # Lógica de negocio extraída
 │ ┗ 📜 useSuscripcionesStats.js # Cálculo de totales y formateo
 ┣ 📂 pages            # Vistas principales (Enrutadas)
 │ ┣ 📜 SuscripcionesList.jsx  # Lista principal
 │ ┗ 📜 SuscripcionForm.jsx    # Formulario de creación/edición
 ┣ 📂 utils            # Constantes y utilidades
 │ ┗ 📜 constants.js         # Arrays estáticos (ej: Categorías)
 ┣ 📜 App.jsx
 ┗ 📜 main.jsx
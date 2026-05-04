// src/App.jsx
import AppRouter from './router/AppRouter';
import Navbar from './components/Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';// Aquí estamos importando los estilos de react-toastify
  
function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Navbar />
      <main className="container mx-auto">
        <AppRouter />
      </main>
      {/* Este componente es el que se encarga de mostrar las notificaciones en pantalla. Lo colocamos aquí para que esté disponible en toda la app */}
      <ToastContainer 
        position="bottom-right"
        autoClose={3000}
      />
    </div>
  );
}

export default App;
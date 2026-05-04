import { Link } from 'react-router-dom';

export default function Home() {
    
  // Array con datos falsos solo para generar la vista de otras opciones
    const otrasCategorias = [
        { nombre: "Servicios del Hogar", icono: "💡", desc: "Controla gastos de luz, agua, gas e internet." },
        { nombre: "Tarjetas de Crédito", icono: "💳", desc: "Resúmenes de Visa, Mastercard, Amex, etc." },
        { nombre: "Salud y Bienestar", icono: "🏥", desc: "Cuotas de obra social, prepaga y gimnasio." },
        { nombre: "Seguros", icono: "🛡️", desc: "Pólizas de auto, hogar, vida y tecnología." },
        { nombre: "Impuestos", icono: "🏛️", desc: "Vencimientos de patentes, rentas y municipalidad." },
        { nombre: "Educación", icono: "📚", desc: "Matrículas de colegio, universidad o cursos online." }
    ];

    return (
        <div className="p-6 max-w-6xl mx-auto mt-4">
    
            {/* SECCIÓN PRINCIPAL: Banner de Bienvenida */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-3xl p-10 mb-12 shadow-lg text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <h1 className="text-4xl md:text-5xl font-black mb-4">🏠 Bienvenido a tu Panel</h1>
                    <p className="text-blue-100 text-lg md:text-xl mb-6 max-w-xl">
                        Administra todos tus gastos fijos y suscripciones en un solo lugar. Mantén tus finanzas ordenadas y no te pierdas ningún vencimiento.
                    </p>
                    <Link 
                        to="/suscripciones" 
                        className="bg-white text-blue-600 font-bold px-8 py-3 rounded-full hover:bg-blue-50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 inline-block"
                        > Ver mis Suscripciones
                    </Link>
                </div>
                    {/* Un pequeño gráfico decorativo hecho con Tailwind, solo se ve en pantallas grandes */}
                    <div className="hidden md:flex gap-4 items-end h-32 opacity-80">
                    <div className="w-8 bg-white rounded-t-md h-12"></div>
                    <div className="w-8 bg-white rounded-t-md h-24"></div>
                    <div className="w-8 bg-white rounded-t-md h-16"></div>
                    <div className="w-8 bg-white rounded-t-md h-32"></div>
            </div>
        </div>

        {/* SECCIÓN DE SUGERENCIAS: Solo vista */}
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Explora otros módulos</h2>
            <p className="text-gray-500 mt-1">Nuevas funciones que se integrarán próximamente a la plataforma:</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otrasCategorias.map((cat, index) => (
                <div 
                    key={index} 
                    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 opacity-75 hover:opacity-100 transition-opacity duration-300 cursor-not-allowed group"
                    >
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform origin-left">{cat.icono}</div>
                        <h3 className="text-xl font-bold text-gray-800">{cat.nombre}</h3>
                        <p className="text-gray-500 text-sm mt-2">{cat.desc}</p>
                        <div className="mt-6 flex justify-between items-center border-t border-gray-100 pt-4">
                            <span className="text-xs font-bold text-gray-400">Estado:</span>
                            <span className="text-xs font-bold bg-gray-100 text-gray-500 px-3 py-1 rounded-full">
                                ⏳ Próximamente</span>
                        </div>
                    </div>
                    ))}
                </div>

        </div>
    );
}
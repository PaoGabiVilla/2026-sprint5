// src/router/AppRouter.jsx
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import SuscripcionesList from "../pages/SuscripcionesList";
import SuscripcionDetail from "../pages/SuscripcionDetail";
import SuscripcionForm from "../pages/SuscripcionForm";
import NotFound from "../pages/NotFound";

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/suscripciones" element={<SuscripcionesList />} />
            <Route path="/suscripciones/create" element={<SuscripcionForm />} /> 
            <Route path="/suscripciones/:id" element={<SuscripcionDetail />} />
            <Route path="/suscripciones/:id/edit" element={<SuscripcionForm />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
            
}
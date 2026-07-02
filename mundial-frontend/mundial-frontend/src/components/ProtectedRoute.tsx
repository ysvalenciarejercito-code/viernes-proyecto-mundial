// src/components/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";


interface Props {
children: JSX.Element;
}

export default function ProtectedRoute({ children }: Props) {
  // Verificamos si existe el JWT en el localStorage
const token = localStorage.getItem("token");

  // Si no hay token, lo mandamos directo al login
if (!token) {
    return <Navigate to="/login" replace />;
}

  // Si hay token, permitimos ver la página (Results)
return children;
}
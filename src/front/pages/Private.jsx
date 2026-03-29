import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BackendURL } from "../components/BackendURL";

export const Private = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = sessionStorage.getItem("token");

        // Si no hay token → redirigir al login
        if (!token) {
            navigate("/login");
            return;
        }

        // Validar token con el backend
        const validateToken = async () => {
            try {
                const resp = await fetch(`${BackendURL}/api/private`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await resp.json();

                if (!resp.ok) {
                    setError("Token inválido o expirado");
                    sessionStorage.removeItem("token");
                    navigate("/login");
                    return;
                }

                setUser(data.user);

            } catch (err) {
                setError("Error de conexión con el servidor");
            }
        };

        validateToken();
    }, [navigate]);

    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">{error}</div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="container mt-5">
                <p>Cargando...</p>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Zona Privada</h2>
            <p>Bienvenido, <strong>{user.email}</strong></p>

            <div className="alert alert-success mt-4">
                Este contenido solo puede verlo un usuario autenticado.
            </div>
        </div>
    );
};

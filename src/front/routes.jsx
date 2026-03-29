import {
    createBrowserRouter,
    createRoutesFromElements,
    Route
} from "react-router-dom";

import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";

// Páginas de autenticación
import { Signup } from "./pages/Signup";
import { Login } from "./pages/Login";
import { Private } from "./pages/Private";

export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<Layout />} errorElement={<h1>Not found!</h1>} >

            {/* Página pública */}
            <Route path="/" element={<Home />} />

            {/* Autenticación */}
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />

            {/* Ruta privada */}
            <Route path="/private" element={<Private />} />

        </Route>
    )
);

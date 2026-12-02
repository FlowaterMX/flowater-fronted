
import { useState } from "react";

interface IDimissAlert {
    id: number;
    onDismiss: () => void;
}

export default function DimissAlert({ id, onDismiss }: IDimissAlert) {

    const [loading, setLoading] = useState(false);
    const [dismissed] = useState(false);

    async function fetchAwait() {
        try {
            setLoading(true);

            const response = await fetch(
                `http://localhost:3000/alerts/${id}`,
                { method: "PATCH" }
            );

            if (!response.ok) {
                console.log("Error al leer la notificación");
                return;
            }

            onDismiss();

        } catch (error) {
            console.error("Error de conexión:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <button
                onClick={fetchAwait}
                disabled={loading || dismissed}
                className="bg-red-500 py-1 px-2 rounded-2xl text-white text-sm ml-auto cursor-pointer disabled:opacity-50"
            >
                {loading ? "Procesando..." : "Aceptar"}
            </button>
        </div>
    );
}


import { useState } from "react";
import type { IAlert } from "../../interfaces/components/IAlert";
import DimissAlert from "./DimissAlert";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCircleCheck,
    faCircleExclamation,
} from "@fortawesome/free-solid-svg-icons";

export function AlertSurface({ id, message, type }: IAlert) {

    const [dismissed, setDismissed] = useState(false);

    // Alertas de éxito
    if (type !== "danger") {
        return (
            <div className="flex items-center gap-4 mt-4 px-4 py-3 rounded-2xl bg-green-200 animate-slide-in">
                <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="text-green-600"
                />

                <p className="text-green-700">
                    {message}
                </p>
            </div>
        );
    }

    // Alertas de peligro
    return (
        <div
            className={`flex items-center gap-4 mt-4 px-4 py-3 rounded-2xl bg-red-200
            ${dismissed ? "animate-dismiss pointer-events-none" : "animate-slide-in"}`}
        >
            <FontAwesomeIcon
                icon={faCircleExclamation}
                className="text-red-600"
            />

            <p className="text-red-700">
                <span className="font-semibold">Alerta #{id}:</span> {message}
            </p>

            <DimissAlert
                id={id}
                onDismiss={() => setDismissed(true)}
            />
        </div>
    );
}

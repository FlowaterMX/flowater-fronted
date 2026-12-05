
import { useEffect, useState } from 'react';
import type { INotification } from '../interfaces/INotification';
import { NotificationsHistoryTable } from '../components/flowbite/NotificationsHistoryTable';
import { NotificationsHistoryTableSkeleton } from '../components/molecule/TableSkeleton';

export default function NotificationsHistory() {
    const [notifications, setHistoryNotifications] =
        useState<INotification[]>([]);

    const base: INotification[] = [
        {
            id: 1,
            type: "FUGA",
            is_read: false,
            message: "Posible fuga de agua detectada en la tubería principal",
            start_time: "2026-12-02T08:15:00.000Z",
            end_time: "2026-12-02T08:45:00.000Z"
        },
        {
            id: 2,
            type: "CONSUMO_ALTO",
            is_read: true,
            message: "El consumo de agua superó el límite establecido",
            start_time: "2026-12-02T07:30:00.000Z",
            end_time: "2026-12-02T07:50:00.000Z"
        },
        // ...pega aquí tus otros registros únicos (ids 3 al 10)
    ];

    const dataa: INotification[] = Array.from({ length: 30 }, (_, i) => ({
        ...base[i % base.length],
        id: i + 1
    }));

    const [ready, setReady] = useState(false);

    useEffect(() => {
        async function fetchNotifications() {
            try {
                const response = await fetch('http://localhost:3000/alerts');

                if (!response.ok) {
                    throw new Error('Error al obtener las notificaciones');
                }

                const data: INotification[] = await response.json();

                setHistoryNotifications(data);
            } catch (error) {
                console.error(error);
            } finally {
                setReady(true);
            }
        }

        fetchNotifications();
    }, []);

    return (
        <>
            <h1 className="text-4xl font-bold mt-10 mb-14">
                Historial de notificaciones
            </h1>

            {ready ? (
                <NotificationsHistoryTable data={notifications}></NotificationsHistoryTable>
            ) : (
                <NotificationsHistoryTableSkeleton />
            )}
        </>
    );
}

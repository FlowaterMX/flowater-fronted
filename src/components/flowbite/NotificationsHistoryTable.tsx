import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeadCell,
    TableRow,
    Pagination
} from "flowbite-react";

import { useState, useEffect } from "react";
import type { INotification } from "../../interfaces/INotification";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";

interface ITable {
    data: INotification[];
}

const diccionario = {
    FUGA: {
        label: 'Fuga',
        icon: 'water_drop',
        icon_color: 'text-blue-500'
    },
    LLAVE_ABIERTA: {
        label: 'Llave abierta',
        icon: 'faucet',
        icon_color: 'text-green-400'
    },
};

const ITEMS_PER_PAGE = 10;

export function NotificationsHistoryTable({ data }: ITable) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.max(1, Math.ceil(data.length / ITEMS_PER_PAGE));

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentNotifications = data.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    // Solo corrige la página si ya no existe (por ejemplo, si disminuyen los registros)
    useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(totalPages);
    }, [totalPages, currentPage]);

    return (
        <div className="overflow-x-auto">
            <Table striped className="shadow-md border border-gray-200 rounded-full!">
                <TableHead>
                    <TableRow>
                        <TableHeadCell>ID</TableHeadCell>
                        <TableHeadCell>Tipo</TableHeadCell>
                        <TableHeadCell>Mensaje</TableHeadCell>
                        <TableHeadCell>Estado</TableHeadCell>
                        <TableHeadCell>Fecha emitida</TableHeadCell>
                    </TableRow>
                </TableHead>

                <TableBody className="divide-y">
                    {currentNotifications.map((notification) => (
                        <TableRow
                            key={notification.id}
                            className="border-none hover:bg-blue-100"
                        >
                            <TableCell>{notification.id}</TableCell>

                            <TableCell>
                                {notification.type in diccionario ? (
                                    <div className="flex items-center gap-3">
                                        <span className={`material-symbols-outlined text-xl ${diccionario[notification.type].icon_color}`}>
                                            {diccionario[notification.type].icon}
                                        </span>

                                        {diccionario[notification.type].label}
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-xl text-gray-500">
                                            help
                                        </span>
                                        Otro
                                    </div>
                                )}
                            </TableCell>

                            <TableCell>{notification.message}</TableCell>

                            <TableCell>
                                <div className={`flex items-center gap-2 ${notification.is_read ? 'text-blue-500' : 'text-gray-500'}`}>
                                    <FontAwesomeIcon icon={faCircle} className="text-[10px]" />
                                    {notification.is_read ? 'Leída' : 'No leída'}
                                </div>
                            </TableCell>

                            <TableCell>
                                <FontAwesomeIcon icon={faClock} className="text-[15px] mr-2" />
                                {new Date(notification.start_time).toLocaleString("es-MX")}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {totalPages > 1 && (
                <div className="flex justify-center mt-4">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        showIcons
                    />
                </div>
            )}
        </div>
    );
}
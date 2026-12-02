import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeadCell,
    TableRow
} from "flowbite-react";
import Bone from "../atom/Bone";

// Ajusta este import a la librería de donde viene tu Bone


const ROWS = 10;

// Anchos variados del mensaje para que se vea más natural
const messageWidths = ["w-80", "w-72", "w-96", "w-64", "w-80"];

export function NotificationsHistoryTableSkeleton() {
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
                    {Array.from({ length: ROWS }).map((_, i) => (
                        <TableRow key={i} className="border-none">
                            {/* ID */}
                            <TableCell>
                                <Bone className="h-4 w-6 rounded-md" />
                            </TableCell>

                            {/* Tipo: icono + etiqueta */}
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <Bone className="h-6 w-6 rounded-full" />
                                    <Bone className="h-4 w-16 rounded-md" />
                                </div>
                            </TableCell>

                            {/* Mensaje */}
                            <TableCell>
                                <Bone className={`h-4 rounded-md ${messageWidths[i % messageWidths.length]}`} />
                            </TableCell>

                            {/* Estado: punto + texto */}
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Bone className="h-2.5 w-2.5 rounded-full" />
                                    <Bone className="h-4 w-16 rounded-md" />
                                </div>
                            </TableCell>

                            {/* Fecha: icono + fecha */}
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Bone className="h-4 w-4 rounded-full" />
                                    <Bone className="h-4 w-36 rounded-md" />
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {/* Paginación */}
            <div className="flex justify-center mt-4">
                <Bone className="h-10 w-72 rounded-lg" />
            </div>
        </div>
    );
}
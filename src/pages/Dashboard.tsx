import { useEffect, useState } from "react";
import Sidebar from "../components/flowbite/SlidebarComponent";
import type { TSidebarItemId } from "../types/TSideBarItemId";
import Graphs from './Graphs';

function Dashboard() {
    const [active, setActive] = useState<TSidebarItemId>("dashboard");

    useEffect(() => { //*Permite que cuando el usuario entre a la página/componente, lo mande al top del scroll//
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [active]); //use effect permite ejecutar el bloque de código cuando se cambie un estado de alguna variable

    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            <Sidebar activeItem={active} onNavigate={setActive} />

            <main className="flex-1 bg-[#f6f7fd] p-6">
                {active === "dashboard" &&
                    <div>
                        <Graphs></Graphs>
                    </div>}
                {active === "historial" && <div>Contenido del Historial</div>}
                {active === "alertas" && <div>Contenido de Alertas</div>}
            </main>
        </div>
    );
}

export default Dashboard;
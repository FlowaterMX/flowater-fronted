import { useState } from "react";
import {
    Sidebar as FlowbiteSidebar,
    SidebarItem,
    SidebarItemGroup,
    SidebarItems,
} from "flowbite-react";
import type { IconType } from "react-icons";
import { LuLayoutDashboard, LuHistory, LuBell, LuMenu, LuX } from "react-icons/lu";
import LogoComponent from "../LogoComponent"; // ajusta la ruta
import type { TSidebarItemId } from "../../types/TSideBarItemId";

interface NavItem {
    id: TSidebarItemId;
    label: string;
    icon: IconType;
}

const NAV_ITEMS: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: LuLayoutDashboard },
    { id: "historial", label: "Historial", icon: LuHistory },
    { id: "alertas", label: "Alertas", icon: LuBell },
];

const sidebarTheme = {
    root: {
        base: "h-screen w-[200px] shrink-0",
        inner: "h-full overflow-y-auto overflow-x-hidden rounded-none bg-[#163248] px-5 py-9",
    },
    item: {
        base: "flex items-center justify-start rounded-lg p-3 text-base font-normal text-white hover:bg-white/10",
        active: "bg-[#1f4468]",
        content: { base: "flex-1 whitespace-nowrap px-3" },
        icon: {
            base: "h-5 w-5 shrink-0 text-white",
            active: "text-white",
        },
    },
    itemGroup: {
        base: "mt-0 space-y-3 border-t-0 pt-0",
    },
};

interface SidebarProps {
    activeItem: TSidebarItemId;
    onNavigate: (id: TSidebarItemId) => void;
}

export default function Sidebar({ activeItem, onNavigate }: SidebarProps) {
    const [menuOpen, setMenuOpen] = useState(false);

    const handleMobileNavigate = (id: TSidebarItemId) => {
        onNavigate(id);
        setMenuOpen(false); // cierra el menú al elegir una opción
    };

    return (
        <>
            {/* Escritorio: sidebar lateral */}
            <div className="sticky top-0 hidden h-screen md:block">
                <FlowbiteSidebar aria-label="Navegación principal" theme={sidebarTheme}>
                    <div className="mb-9 flex flex-col items-center">
                        <a href="/"><LogoComponent variant="white" /></a>
                    </div>

                    <SidebarItems>
                        <SidebarItemGroup>
                            {NAV_ITEMS.map(({ id, label, icon }) => (
                                <SidebarItem
                                    key={id}
                                    as="button"
                                    icon={icon}
                                    active={activeItem === id}
                                    onClick={() => onNavigate(id)}
                                    className="w-full"
                                >
                                    {label}
                                </SidebarItem>
                            ))}
                        </SidebarItemGroup>
                    </SidebarItems>
                </FlowbiteSidebar>
            </div>

            {/* Celular: navbar con hamburguesa */}
            <header className="sticky top-0 z-40 bg-[#163248] md:hidden">
                <div className="flex items-center justify-between px-4 py-3">
                    <div className="w-28">
                        <LogoComponent variant="white" />
                    </div>

                    <button
                        type="button"
                        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="rounded-lg p-2 text-white hover:bg-white/10"
                    >
                        {menuOpen ? <LuX className="h-6 w-6" /> : <LuMenu className="h-6 w-6" />}
                    </button>
                </div>

                {menuOpen && (
                    <nav
                        id="mobile-menu"
                        aria-label="Navegación principal"
                        className="border-t border-white/10 px-4 pb-4 pt-3"
                    >
                        <ul className="space-y-2">
                            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                                <li key={id}>
                                    <button
                                        type="button"
                                        onClick={() => handleMobileNavigate(id)}
                                        className={`flex w-full items-center gap-3 rounded-lg p-3 text-base text-white hover:bg-white/10 ${activeItem === id ? "bg-[#1f4468]" : ""
                                            }`}
                                    >
                                        <Icon className="h-5 w-5 shrink-0" />
                                        {label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </header>
        </>
    );
}
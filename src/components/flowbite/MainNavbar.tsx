import {
    Navbar,
    NavbarBrand,
    NavbarCollapse,
    NavbarToggle,
    DarkThemeToggle,
    NavbarLink,
} from "flowbite-react";

import LogoComponent from "../LogoComponent";

// Font Awesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGripVertical } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router";

const NAV_LINKS = [
    { label: "Inicio", href: "#inicio" },
    { label: "Conoce Flowater", href: "#conoce-flowater" },
    { label: "Contacto", href: "#contacto" },
];

const dashboardButtonStyles = `
    bg-primario! text-white!
    dark:bg-white! dark:text-primario!
    cursor-pointer gap-2
    py-2 px-4 rounded-full
`;

function MainNavbar() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
            <Navbar
                className="
                    mx-auto max-w-7xl
                    rounded-4xl shadow-2xl
                    bg-white! dark:bg-primario!
                "
            >
                {/* Logo*/}
                <NavbarBrand href="/">
                    <LogoComponent />
                </NavbarBrand>

                <div className="flex items-center gap-2 md:order-2">
                    <Link
                        to="/dashboard"
                        className={`hidden md:inline-flex ${dashboardButtonStyles}`}
                    >
                        <FontAwesomeIcon icon={faGripVertical} className="text-xl" />
                        Dashboard
                    </Link>

                    <DarkThemeToggle />

                    <NavbarToggle />
                </div>

                {/* Menú*/}
                <NavbarCollapse className="md:order-1 md:items-center">
                    {NAV_LINKS.map(({ label, href }) => (
                        <NavbarLink
                            key={href}
                            href={href}
                            className="text-primario! dark:text-white! text-center"
                        >
                            {label}
                        </NavbarLink>
                    ))}

                    {/*Dasboard*/}
                    <li className="md:hidden mt-2 flex justify-center">
                        <Link
                            to="/dashboard"
                            className={`md:hidden ${dashboardButtonStyles}`}
                        >
                            <FontAwesomeIcon icon={faGripVertical} className="text-xl" />
                            Dashboard
                        </Link>
                    </li>
                </NavbarCollapse>
            </Navbar>
        </header>
    );
}

export default MainNavbar;
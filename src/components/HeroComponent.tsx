import { Button } from "flowbite-react";
import svgHero from "../assets/svg/hero_svg.svg"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMedal } from "@fortawesome/free-solid-svg-icons";

function HeroComponent() {
    return (
        <>
            <div className="flex flex-col md:flex-row lg:items-center justify-between h-fit sm:h-full">
                <div className="flex flex-col gap-4 sm:gap-8">

                    <span className="py-2 rounded-4xl w-fit text-xl text-[#407bff]">
                        <FontAwesomeIcon icon={faMedal} className="text-xl mr-2"></FontAwesomeIcon>
                        Somos tu mejor opción
                    </span>

                    <p className="text-3xl md:text-6xl lg:leading-17 text-primario dark:text-white">Monitorea tu <br />consumo de <br /> agua en <br /> <b>tiempo real</b></p>

                    <a href="#conoce-flowater" className="bg-primario cursor-pointer px-4 py-2 w-fit text-lg font-light rounded-3xl text-white">Saber más</a>
                </div>
                <div>
                    <img src={svgHero} alt="img_hero" />
                </div>
            </div>
        </>
    );
}

export default HeroComponent;
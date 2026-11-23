import type { ILogoVariant } from '../interfaces/components/ILogoVariant';
import LogoImage from './atom/LogoImage';

function LogoComponent({ variant = "adaptive" }: ILogoVariant) {

    const textColor = {
        white: "text-white",
        primario: "text-primario",
        adaptive: "text-primario dark:text-white!"
    };

    return (
        <div className="flex w-fit items-center space-x-2 bg-transparent px-4">
            <LogoImage />

            <span className={`logoFont text-2xl sm:text-3xl ${textColor[variant] || textColor.adaptive}`}>
                Flowater
            </span>
        </div>
    );
}

export default LogoComponent;

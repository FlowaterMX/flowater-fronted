import { Button } from "flowbite-react";
import type { IButton } from "../../interfaces/components/IButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function ButtonF({
    icon,
    color = "bg-primario",
    size = "sm",
    text = ""
}: IButton) {

    const iconSizes = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
        xl: "text-xl"
    };

    return (
        <Button className="cursor-pointer flex gap-3 w-fit mx-auto" color={color} pill size={size}>
            {icon && (
                <FontAwesomeIcon
                    icon={icon}
                    className={iconSizes[size]}
                />
            )}
            {text}
        </Button>
    );
}

export default ButtonF;
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IIconBadge } from "../../interfaces/components/IIconBadge";

function IconBadge({
    icon,
    bgColor = "bg-[#e8f2fe] dark:bg-primario",
    iconColor = "text-primario dark:text-white",
    iconSize = "text-6xl"
}: IIconBadge) {
    return (
        <span className={`
      ${bgColor}
      ${iconColor}
      ${iconSize}
      p-4
      rounded-full
      aspect-square
      shrink-0
      flex items-center justify-center
    `}>
            <FontAwesomeIcon icon={icon} />
        </span>
    );
}

export default IconBadge;
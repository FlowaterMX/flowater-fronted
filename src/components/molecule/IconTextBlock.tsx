import type { IIConTextBlockProps } from "../../interfaces/components/IIconTextBlockProps";
import IconBadge from "../atom/IconBagde";


function IconTextBlock({
    icon,
    bgColor,
    iconColor,
    iconSize,
    fontSize,
    title,
    description,
    textColor = "text-primario"
}: IIConTextBlockProps) {
    return (
        <div className="flex gap-4 items-center">
            <IconBadge
                icon={icon}
                bgColor={bgColor}
                iconColor={iconColor}
                iconSize={iconSize}
            />

            <div className={`flex flex-col ${textColor}`}>
                <h3 className={`${fontSize} font-medium`}>{title}</h3>
                <p className={`font-extralight`}>{description}</p>
            </div>
        </div>
    );
}

export default IconTextBlock;
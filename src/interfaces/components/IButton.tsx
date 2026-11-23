import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import type { TButtonColor } from "../../types/TButtonColor"

export interface IButton {
    icon?: IconProp,
    color?: TButtonColor,
    size?: 'xs' | 'sm' | 'lg' | 'xl',
    text?: string;
}
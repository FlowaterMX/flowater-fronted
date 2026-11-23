import type { IIconBadge } from "./IIconBadge";

export interface IIConTextBlockProps extends IIconBadge {
    title: string,
    description: string
    fontSize?: string
    textColor?: "text-white" | "text-primario"
}
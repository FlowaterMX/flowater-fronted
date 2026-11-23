import type { ICardSurfaceProps } from "../../interfaces/components/ICardSurfaceProps";


function CardSurface({
    children,
    bgColor = "bg-white",
    padding = "p-4",
    max_width = "w-full"
}: ICardSurfaceProps) {
    return (
        <div className={`${bgColor} ${padding} rounded-xl shadow-2xl my-10 ${max_width} mx-auto h-full`}>
            {children}
        </div>
    );
}

export default CardSurface;
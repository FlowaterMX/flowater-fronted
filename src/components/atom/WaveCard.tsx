import { useId } from "react";

export default function WaveCard() {
    const id = useId();

    return (
        <div className="pointer-events-none absolute bottom-0 left-0 h-20 w-full overflow-hidden">
            <svg
                className="wave-move absolute bottom-0 left-0 h-full w-[200%]"
                viewBox="0 0 800 100"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b9cf5" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#3b9cf5" stopOpacity="0.04" />
                    </linearGradient>
                </defs>

                <path
                    d="M0 50 C 50 20, 150 20, 200 50 S 350 80, 400 50 S 550 20, 600 50 S 750 80, 800 50 V100 H0 Z"
                    fill={`url(#${id})`}
                />
                <path
                    d="M0 50 C 50 20, 150 20, 200 50 S 350 80, 400 50 S 550 20, 600 50 S 750 80, 800 50"
                    fill="none"
                    stroke="#3b9cf5"
                    strokeWidth="3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
        </div>
    );
}
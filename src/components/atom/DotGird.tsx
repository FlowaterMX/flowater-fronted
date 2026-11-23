function DotGrid({ className = "" }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={`hidden md:block absolute pointer-events-none ${className}`}
        >
            <svg viewBox="0 0 40 40" className="w-full h-full fill-[#3b9afd]">
                {[6, 20, 34].map((cy) =>
                    [6, 20, 34].map((cx) => (
                        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.2" />
                    ))
                )}
            </svg>
        </div>
    );
}

export default DotGrid;
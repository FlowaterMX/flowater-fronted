import Bone from "../atom/Bone";
import ChartHeader from "../atom/ChartHeader";
import StatCard from "../atom/StatCard";

export default function LineChartCardSkeleton() {
    return (
        <StatCard className="lg:col-span-1">
            <ChartHeader />
            <div className="flex h-64 gap-4">
                <div className="flex flex-col justify-between py-1">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Bone key={i} className="h-3 w-6" />
                    ))}
                </div>
                <Bone className="h-full flex-1 rounded-lg" />
            </div>
            <div className="mt-3 flex justify-between pl-10">
                {Array.from({ length: 7 }).map((_, i) => (
                    <Bone key={i} className="h-3 w-9" />
                ))}
            </div>
        </StatCard>
    );
}
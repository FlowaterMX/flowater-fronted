import Bone from "../atom/Bone";
import StatCard from "../atom/StatCard";

export function StatCardSkeleton() {
    return (
        <StatCard className="h-53.75">
            <Bone className="mb-4 h-7 w-7" />
            <Bone className="mb-4 h-4 w-32" />
            <Bone className="mb-4 h-9 w-28" />
            <Bone className="h-4 w-40" />
        </StatCard>
    );
}
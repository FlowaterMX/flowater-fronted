import Bone from "./Bone";

export default function ChartHeader({ withSelect = true }: { withSelect?: boolean }) {
    return (
        <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <Bone className="h-6 w-6" />
                <Bone className="h-5 w-40" />
            </div>
            {withSelect && <Bone className="h-7 w-24 rounded-full" />}
        </div>
    );
}
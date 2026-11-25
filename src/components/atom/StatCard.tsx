import type { ReactNode } from "react";

export default function StatCard({ className = "", children }: { className?: string; children: ReactNode }) {
    return (
        <div className={`rounded-xl border border-gray-200 bg-white p-5 ${className}`}>
            {children}
        </div>
    );
}

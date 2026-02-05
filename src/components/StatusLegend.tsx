// components/StatusLegend.tsx
import React from "react";

const StatusLegend: React.FC = () => {
	const statuses = [
		{ label: "Not Started", color: "bg-slate-400" },
		{ label: "In Progress", color: "bg-amber-500" },
		{ label: "Completed", color: "bg-emerald-500" },
		{ label: "Partially Uploaded", color: "bg-blue-400" },
		{ label: "Fully Uploaded", color: "bg-blue-700" },
		{ label: "Delayed", color: "bg-red-500" },
	];

	return (
		<div className="flex flex-wrap items-center gap-x-6 gap-y-2">
			{statuses.map((status, index) => (
				<div key={index} className="flex items-center gap-2">
					<div className={`w-2.5 h-2.5 rounded-full ${status.color}`} />
					<span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">{status.label}</span>
				</div>
			))}
		</div>
	);
};

export default StatusLegend;

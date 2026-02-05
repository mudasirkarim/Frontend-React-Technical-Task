import React from "react";
import ProgressGrid from "./ProgressGrid";

const ProgressStatus: React.FC = () => {
	return (
		<section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
			<div className="flex justify-between items-center mb-8">
				<h2 className="text-lg font-bold text-slate-800">Progress Status</h2>

				{/* Status Legend exactly as per image_c100ea.png */}
				<div className="flex gap-4 text-[10px] text-slate-500 font-semibold uppercase tracking-tight">
					<div className="flex items-center gap-1.5">
						<span className="w-2 h-2 rounded-full bg-slate-300" /> Not Started
					</div>
					<div className="flex items-center gap-1.5">
						<span className="w-2 h-2 rounded-full bg-amber-500" /> In Progress
					</div>
					<div className="flex items-center gap-1.5">
						<span className="w-2 h-2 rounded-full bg-emerald-500" /> Completed
					</div>
					<div className="flex items-center gap-1.5">
						<span className="w-2 h-2 rounded-full bg-blue-900" /> Partially Uploaded
					</div>
					<div className="flex items-center gap-1.5">
						<span className="w-2 h-2 rounded-full bg-blue-500" /> Fully Uploaded
					</div>
					<div className="flex items-center gap-1.5">
						<span className="w-2 h-2 rounded-full bg-red-500" /> Delayed
					</div>
				</div>
			</div>

			{/* The 10-column scrollable grid */}
			<div className="overflow-x-auto pb-4 scrollbar-hide">
				<ProgressGrid />
			</div>
		</section>
	);
};

export default ProgressStatus;

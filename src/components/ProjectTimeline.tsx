import React from "react";

const ProjectTimeline = () => {
	const steps = [
		{ date: "Mar 17", label: "Kickoff Workshop", status: "completed" },
		{ date: "March 18", label: "Data Collection", status: "completed" },
		{ date: "May 8", label: "Initial Phase", status: "delayed" }, // Red dot per attachment
		{ date: "May 9–July 12", label: "Verification", status: "pending" },
		{ date: "July 13", label: "Completion Reviews", status: "pending" },
		{ date: "August 21", label: "Cycle Conclusion", status: "pending" },
	];

	return (
		<div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
			<div className="flex justify-between items-center mb-10">
				<h2 className="font-bold text-slate-800 text-lg">Project Timeline</h2>
				<select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-xs font-bold text-slate-500">
					<option>2026</option>
				</select>
			</div>

			<div className="relative flex justify-between items-start px-4">
				{/* Background Line (Light Gray) */}
				<div className="absolute top-[44px] left-8 right-8 h-[6px] bg-slate-100 rounded-full" />

				{/* Active Progress Line (Green) - Ends at May 8 */}
				<div className="absolute top-[44px] left-8 w-[40%] h-[6px] bg-[#22c55e] rounded-full z-10" />

				{steps.map((step, i) => (
					<div key={i} className="relative z-20 flex flex-col items-center text-center w-32">
						{/* Date Label */}
						<span className="text-[11px] font-bold text-slate-300 mb-4 uppercase tracking-tighter">{step.date}</span>

						{/* Status Dot */}
						<div className={`w-4 h-4 rounded-full border-4 border-white shadow-sm ring-2 ${step.status === "completed" ? "bg-[#22c55e] ring-[#22c55e]" : step.status === "delayed" ? "bg-[#ef4444] ring-[#ef4444]" : "bg-white ring-slate-200"}`} />

						{/* Label */}
						<span className="mt-4 text-[11px] font-black text-slate-800 leading-tight">
							{step.label.split(" ").map((word, idx) => (
								<React.Fragment key={idx}>
									{word}
									<br />
								</React.Fragment>
							))}
						</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default ProjectTimeline;

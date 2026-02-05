export const Timeline: React.FC = () => {
	const milestones = [
		{ date: "Mar 17", label: "Kickoff Workshop", status: "completed" },
		{ date: "Mar 18", label: "Data Collection", status: "completed" },
		{ date: "May 8", label: "Initial Phase", status: "delayed" },
		{ date: "May 9-July 12", label: "Verification", status: "delayed" },
		{ date: "July 13", label: "Completion Reviews", status: "delayed" },
		{ date: "August 21", label: "Cycle Conclusion", status: "delayed" },
	];

	return (
		<div className="relative flex justify-between items-start pt-4">
			{/* Background Line */}
			<div className="absolute top-[22px] left-0 w-full h-1 bg-slate-200 z-0" />

			{milestones.map((m, idx) => (
				<div key={idx} className="relative z-10 flex flex-col items-center text-center px-2">
					<div className={`w-4 h-4 rounded-full border-2 border-white shadow-sm mb-2 ${m.status === "completed" ? "bg-emerald-500" : "bg-red-500"}`} />
					<span className="text-xs text-slate-400 font-medium">{m.date}</span>
					<span className="text-sm font-semibold text-slate-700 max-w-[100px]">{m.label}</span>
				</div>
			))}
		</div>
	);
};

// PerformanceAndReadiness.tsx
export const PerformanceAndReadiness = () => {
	return (
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
			{/* 12-Month Performance Chart */}
			<div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
				<h3 className="font-bold text-slate-800 mb-6">12-Month Performance</h3>
				<div className="h-64 flex items-end justify-between gap-2 px-4">
					{[85, 70, 75, 40, 85, 75, 50, 85, 75, 50, 85, 75].map((val, i) => (
						<div key={i} className="flex-1 flex flex-col items-center gap-2">
							<div className="w-full bg-gradient-to-t from-[#3b82f6]/20 to-[#3b82f6] rounded-t-sm" style={{ height: `${val}%` }} />
							<span className="text-[10px] text-slate-400 font-bold uppercase">{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"][i]}</span>
						</div>
					))}
				</div>
			</div>

			{/* Audit Readiness Gauge */}
			<div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center">
				<h3 className="self-start font-bold text-slate-800 mb-6">Audit Readiness</h3>
				<div className="relative mb-8">
					<svg width="180" height="100" viewBox="0 0 100 55">
						<path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#f1f5f9" strokeWidth="8" strokeLinecap="round" />
						<path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#22c55e" strokeWidth="8" strokeLinecap="round" strokeDasharray="126" strokeDashoffset="25.2" />
					</svg>
					<div className="absolute bottom-0 text-center w-full">
						<span className="text-3xl font-black text-slate-800">80%</span>
						<p className="text-[10px] text-slate-400 font-bold uppercase">Readiness Level</p>
					</div>
				</div>
				<div className="grid grid-cols-2 w-full gap-4 border-t pt-4">
					<div className="text-center border-r">
						<p className="text-xl font-black text-slate-800">12</p>
						<p className="text-[10px] text-slate-400 font-bold uppercase">Overdue Stds</p>
					</div>
					<div className="text-center">
						<p className="text-xl font-black text-slate-800">5</p>
						<p className="text-[10px] text-slate-400 font-bold uppercase">Missing Evidence</p>
					</div>
				</div>
			</div>
		</div>
	);
};

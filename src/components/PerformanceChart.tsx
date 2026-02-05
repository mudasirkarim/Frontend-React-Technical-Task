import React from "react";

const PerformanceChart: React.FC = () => {
	// Data values matched to the height of bars in image_cd30e5.png
	const data = [
		{ month: "Jan", value: 85 },
		{ month: "Feb", value: 75 },
		{ month: "Mar", value: 80 },
		{ month: "Apr", value: 45 },
		{ month: "May", value: 85 },
		{ month: "Jun", value: 78 },
		{ month: "Jul", value: 58 },
		{ month: "Aug", value: 85 },
		{ month: "Sept", value: 80 },
		{ month: "Oct", value: 58 },
		{ month: "Nov", value: 85 },
		{ month: "Dec", value: 78 },
	];

	return (
		<div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-full">
			<h3 className="font-bold text-slate-800 text-base mb-10">12-Month Performance</h3>

			<div className="relative h-64 flex items-end justify-between gap-3 px-2 ml-10">
				{/* Y-Axis Labels as seen in image_cd2fe6.png */}
				<div className="absolute left-[-35px] top-0 h-full flex flex-col justify-between text-xs text-slate-300 font-bold pr-4">
					<span>100</span>
					<span>80</span>
					<span>60</span>
					<span>40</span>
					<span>20</span>
					<span>0</span>
				</div>

				{data.map((item, i) => (
					<div key={i} className="flex-1 flex flex-col items-center gap-4 group">
						{/* Gradient Bar: Matches image_cd30e5.png with rounded top and hover effect */}
						<div className={`w-full bg-gradient-to-t from-blue-400/10 via-blue-400/60 to-blue-500 rounded-t-lg transition-all duration-500 ease-out ${i === 0 ? "ring-2 ring-blue-500 ring-offset-2" : ""}`} style={{ height: `${item.value}%` }} />
						{/* X-Axis Labels: All Caps and Bold per image_cd2fe6.png */}
						<span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{item.month}</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default PerformanceChart;

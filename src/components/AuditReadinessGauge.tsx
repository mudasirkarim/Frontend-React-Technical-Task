import React from "react";

interface GaugeProps {
	score: number;
}

const AuditReadinessGauge: React.FC<GaugeProps> = ({ score }) => {
	const circumference = 251; // Circumference for r=80 semi-circle
	const strokeDashoffset = circumference - (score / 100) * circumference;

	return (
		<div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center">
			<h3 className="self-start font-bold text-slate-800 text-sm mb-6">Audit Readiness</h3>
			<div className="relative mt-4 mb-8">
				<svg width="200" height="110" viewBox="0 0 200 110">
					<path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#f1f5f9" strokeWidth="15" strokeLinecap="round" />
					<path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#22c55e" strokeWidth="15" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} />
				</svg>
				<div className="absolute bottom-0 text-center w-full">
					<span className="text-4xl font-black text-slate-800">{score}%</span>
					<p className="text-[10px] text-slate-400 font-bold uppercase">Readiness Level</p>
				</div>
			</div>
			<div className="grid grid-cols-2 w-full pt-4 border-t border-slate-50">
				<div className="text-center border-r border-slate-100">
					<p className="text-xl font-black text-slate-800">12</p>
					<p className="text-[9px] text-slate-400 font-bold uppercase">Overdue Stds</p>
				</div>
				<div className="text-center">
					<p className="text-xl font-black text-slate-800">5</p>
					<p className="text-[9px] text-slate-400 font-bold uppercase">Missing Evidence</p>
				</div>
			</div>
		</div>
	);
};

export default AuditReadinessGauge;

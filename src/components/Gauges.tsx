// components/Gauges.tsx
export const ComplianceGauge = ({ score }: { score: number }) => (
	<div className="bg-white p-6 rounded-2xl border border-slate-100 flex flex-col items-center">
		<h3 className="self-start font-bold text-slate-800 text-sm mb-6">Overall Compliance Score</h3>
		<div className="relative flex flex-col items-center">
			{/* SVG Semi-Circle Logic */}
			<svg width="180" height="100" viewBox="0 0 100 55">
				<path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#f1f5f9" strokeWidth="8" />
				<path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#ef4444" strokeWidth="8" strokeDasharray="126" strokeDashoffset={126 * (1 - score / 100)} />
			</svg>
			<div className="absolute bottom-0 text-center">
				<span className="text-3xl font-black text-slate-800">{score}%</span>
				<p className="text-[8px] text-slate-400 font-bold uppercase">Basic Standards 2025</p>
			</div>
		</div>
	</div>
);

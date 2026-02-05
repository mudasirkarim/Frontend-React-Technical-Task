const ComplianceGauge = ({ score = 65 }) => {
	// SVG Path calculation for a semi-circle with radius 80
	// Circumference = 2 * π * r / 2 ≈ 251.3
	const circumference = 251.3;
	const offset = circumference - (score / 100) * circumference;

	return (
		<div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center h-full">
			{/* Title alignment */}
			<h3 className="self-start font-bold text-[#1e2b44] text-sm mb-10">Overall Compliance Score</h3>

			<div className="relative mt-2 mb-6">
				<svg width="300" height="auto" viewBox="0 0 220 120">
					{/* Background Arc - Light grey */}
					<path d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke="#f1f5f9" strokeWidth="10" strokeLinecap="round" />
					{/* Progress Arc - Red */}
					<path d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} className="transition-all duration-1000 ease-out" />
				</svg>

				{/* Centered Score Text */}
				<div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
					<span className="text-5xl font-black text-[#1e2b44] tracking-tight">{score}%</span>
					<p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-3">Basic Standards 2025</p>
				</div>
			</div>
		</div>
	);
};
export default ComplianceGauge;

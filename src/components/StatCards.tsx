// components/StatCards.tsx
const stats = [
	{ label: "Overall Progress", value: "78.65%", color: "text-red-500", bg: "bg-red-50" },
	{ label: "Total Criteria", value: "95", color: "text-orange-500", bg: "bg-orange-50" },
	{ label: "Completed Criteria", value: "52", color: "text-red-400", bg: "bg-red-50" },
	{ label: "Evidence Documents", value: "386", color: "text-orange-400", bg: "bg-orange-50" },
	{ label: "Evidence (Completed)", value: "302", color: "text-red-500", bg: "bg-red-50" },
	{ label: "Uploaded To DGA", value: "258", color: "text-orange-500", bg: "bg-orange-50" },
];

const StatCards = () => (
	<div className="grid grid-cols-6 gap-4 mb-6">
		{stats.map((s) => (
			<div key={s.label} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
				<div className="flex justify-between items-start mb-2">
					<span className="text-xl font-black text-slate-800">{s.value}</span>
					<div className={`${s.bg} p-2 rounded-lg text-xs`}>📊</div>
				</div>
				<p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{s.label}</p>
			</div>
		))}
	</div>
);
export default StatCards;

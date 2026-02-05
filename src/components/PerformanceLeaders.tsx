// components/PerformanceLeaders.tsx
const leaders = [
	{ name: "Ahmed Al-Ali", role: "Strategy Perspective", score: 96, img: "/avatar1.jpg" },
	{ name: "Sarah Al-Khaled", role: "Beneficiary Perspective", score: 94, img: "/avatar2.jpg" },
	{ name: "Mohammad Al-Mansour", role: "IT Perspective", score: 92, img: "/avatar3.jpg" },
];

const PerformanceLeaders = () => (
	<div className="bg-white p-6 rounded-2xl border border-slate-100">
		<h3 className="font-bold text-slate-800 text-sm mb-6">Top Performing Perspective Leaders</h3>
		<div className="space-y-6">
			{leaders.map((l) => (
				<div key={l.name} className="flex items-center justify-between">
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden" />
						<div>
							<p className="text-sm font-bold text-slate-800">{l.name}</p>
							<p className="text-[10px] text-slate-400 font-bold uppercase">{l.role}</p>
						</div>
					</div>
					<span className="text-sm font-black text-slate-800">{l.score}%</span>
				</div>
			))}
		</div>
	</div>
);
export default PerformanceLeaders;

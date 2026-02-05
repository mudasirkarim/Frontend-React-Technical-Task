// Components/PerspectiveLeaders.tsx
import React from "react";

const leaders = [
	{ name: "Ahmed Al-Ali", role: "Strategy Perspective", score: 96, img: "https://i.pravatar.cc/150?u=ahmed" },
	{ name: "Sarah Al-Khaled", role: "Beneficiary Perspective", score: 94, img: "https://i.pravatar.cc/150?u=sarah" },
	{ name: "Mohammad Al-Mansour", role: "IT Perspective", score: 92, img: "https://i.pravatar.cc/150?u=moe" },
];

const PerspectiveLeaders: React.FC = () => {
	return (
		<div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full">
			<h2 className="text-lg font-bold mb-6 text-slate-800">Top Performing Perspective Leaders</h2>
			<div className="space-y-6">
				{leaders.map((leader, index) => (
					<div key={index} className="flex items-center justify-between">
						<div className="flex items-center gap-4">
							<img src={leader.img} alt={leader.name} className="w-12 h-12 rounded-full object-cover border-2 border-slate-100" />
							<div>
								<h4 className="font-bold text-slate-800 leading-tight">{leader.name}</h4>
								<p className="text-sm text-slate-500">{leader.role}</p>
							</div>
						</div>
						<div className="text-right">
							<span className="text-lg font-bold text-slate-800">{leader.score}%</span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default PerspectiveLeaders;

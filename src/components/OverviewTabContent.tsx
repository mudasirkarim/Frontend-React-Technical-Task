import * as React from "react";

interface Requirement {
	id: string;
	label: string;
	content: string;
}

interface Leader {
	id: number;
	name: string;
	role: string;
	avatar: string;
}

const requirements: Requirement[] = [
	{ id: "1", label: "Objective", content: "Develop A Digital Transformation Strategy Aligned With The Organization's Strategy And The Objectives Of Saudi Vision 2030." },
	{
		id: "2",
		label: "Implementation Requirements",
		content:
			"Prepare A Digital Transformation Strategy For The Transition To Electronic Government Transactions, Including The Following: A. The Organization's Vision, Mission, Strategic Pillars, And Strategic Objectives, And Their Alignment With The Organization's Overall Strategy. B. Strategic Initiatives, Programs, And Performance Indicators. C. A Clear Methodology For Integration And Coordination With Relevant External Entities To Achieve The Strategy's Objectives. D. Required Competencies, Capabilities, And Skills Necessary To Achieve The Strategy's Objectives.",
	},
	{ id: "3", label: "Evidence Documents", content: "Submit The Approved Digital Transformation Strategy That Includes All The Requirements Of This Standard, Provided That It Has Been Approved Within A Period Not Exceeding 36 Months." },
	{ id: "4", label: "Related Regulations", content: "Council Of Ministers Resolution No. (40) Dated 27/2/1427H, Clause (16)." },
	{ id: "5", label: "Scope", content: "All Government Entities." },
];

const leaders: Leader[] = [
	{ id: 1, name: "Ahmed Al-Ali", role: "Strategy Perspective", avatar: "https://i.pravatar.cc/150?u=ahmed1" },
	{ id: 2, name: "Ahmed Al-Ali", role: "Strategy Perspective", avatar: "https://i.pravatar.cc/150?u=ahmed2" },
];

const OverviewTabContent: React.FC = () => {
	return (
		<>
			{/* Requirement Table Container */}
			<div className="bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-sm p-8">
				<div className="flex flex-col gap-4">
					{requirements.map((req) => (
						<div key={req.id} className="flex gap-4">
							{/* Left Side Labels - Fixed Width */}
							<div className="w-44 shrink-0 bg-[#f8fafc] p-5 rounded-2xl flex items-center">
								<span className="text-sm font-bold text-[#475569] leading-tight">{req.label}</span>
							</div>
							{/* Right Side Content - Flexible Width */}
							<div className="flex-1 bg-[#f8fafc] p-6 rounded-2xl">
								<p className="text-sm text-[#475569] leading-relaxed font-medium">{req.content}</p>
							</div>
						</div>
					))}
				</div>
			</div>
			{/* Leaders Section */}
			<div className="bg-white border border-slate-100 rounded-[32px] shadow-sm p-8">
				<h3 className="text-sm font-black text-[#1e2b44] mb-6 uppercase tracking-wider">Leaders</h3>
				<div className="flex flex-wrap gap-4">
					{leaders.map((leader) => (
						<div key={leader.id} className="bg-[#f8fafc] p-3 rounded-2xl flex items-center gap-4 border border-transparent hover:border-slate-100 transition-all pr-12">
							<img src={leader.avatar} alt={leader.name} className="w-11 h-11 rounded-full object-cover border-2 border-white" />
							<div className="flex flex-col">
								<span className="text-[13px] font-black text-[#1e2b44] tracking-tight">{leader.name}</span>
								<span className="text-[11px] text-slate-400 font-bold">{leader.role}</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</>
	);
};
export default OverviewTabContent;

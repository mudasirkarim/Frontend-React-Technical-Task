import React from "react";
// Ensure these are imported from lucide-react or your icon library

interface StatCardProps {
	icon: React.ReactNode;
	val: string;
	label: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, val, label }) => (
	<div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02]">
		<div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-center">
			{/* Ensure icons use the red color #ef4444 to match your design */}
			{React.cloneElement(icon as React.ReactElement<{ size?: number; className?: string }>, { size: 24, className: "text-[#ef4444]" })}
		</div>
		<div>
			<div className="text-2xl font-black text-[#1e2b44] leading-none mb-1">{val}</div>
			<div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{label}</div>
		</div>
	</div>
);
export default StatCard;

import React from "react";
import { LayoutDashboard, Target, CheckSquare, FileText, BarChart3, Users } from "lucide-react";

interface SidebarProps {
	className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className }) => {
	const menuItems = [
		{ name: "Dashboard", Icon: LayoutDashboard, active: true },
		{ name: "Perspectives", Icon: Target, active: false },
		{ name: "Tasks", Icon: CheckSquare, active: false },
		{ name: "Documents", Icon: FileText, active: false },
		{ name: "Reports", Icon: BarChart3, active: false },
		{ name: "Users & Roles", Icon: Users, active: false },
	];

	return (
		<aside className={`${className} bg-[#1e2b44] flex flex-col w-64 h-screen sticky top-0 z-50`}>
			{/* Brand Header */}
			<div className="p-8 pb-10">
				<h1 className="text-white text-2xl font-black italic tracking-tighter uppercase">TAHWUL</h1>
				<p className="text-[#94a3b8] text-[9px] font-bold uppercase tracking-widest leading-tight mt-1">
					Enabling Digital <br /> Transformation
				</p>
			</div>

			{/* Navigation List */}
			<nav className="flex-1 px-4 space-y-3">
				{menuItems.map((item) => (
					<button key={item.name} className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl font-bold transition-all ${item.active ? "bg-white text-[#1e2b44] shadow-lg" : "text-[#94a3b8] hover:bg-white/5"}`}>
						{/* The Icon component is rendered directly with props */}
						<item.Icon size={20} className={item.active ? "text-[#ef4444]" : "text-[#ef4444] opacity-80"} />
						<span className="text-sm tracking-tight">{item.name}</span>
					</button>
				))}
			</nav>
		</aside>
	);
};

export default Sidebar;

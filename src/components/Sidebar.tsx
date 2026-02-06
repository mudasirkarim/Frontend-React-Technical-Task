import { Link, useLocation } from "react-router-dom";
import { BarChart3, CheckSquare, FileText, LayoutDashboard, Target, Users } from "lucide-react";
import React from "react";
interface SidebarProps {
	className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className }) => {
	const location = useLocation();
	const menuItems = [
		{ name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} />, active: true },
		{ name: "Strategic Planning", path: "/strategic-planning", icon: <Target size={20} />, active: false },
		{ name: "Strategic Evidence", path: "/strategic-planning-evidence", icon: <CheckSquare size={20} />, active: false },
		{ name: "Documents", path: "/documents", icon: <FileText size={20} />, active: false },
		{ name: "Reports", path: "/reports", icon: <BarChart3 size={20} />, active: false },
		{ name: "Users & Roles", path: "/users-roles", icon: <Users size={20} />, active: false },
	];

	return (
		<aside className={`${className} bg-[#1e2b44] p-4`}>
			{/* Brand Header */}
			<div className="p-8 pb-10">
		<Link to="/"><img src="/Tahwul_logo.png" alt="TAHWUL" className="w-32 h-12" /></Link>
				{/* <h1 className="text-white text-2xl font-black italic tracking-tighter uppercase">TAHWUL</h1>
				<p className="text-[#94a3b8] text-[9px] font-bold uppercase tracking-widest leading-tight mt-1">
					Enabling Digital <br /> Transformation
				</p> */}
			</div>

			<nav className="space-y-3">
				{menuItems.map((item) => {
					const isActive = location.pathname === item.path;
					return (
						<Link key={item.name} to={item.path} className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl font-bold transition-all ${isActive ? "bg-white text-[#1e2b44]" : "text-slate-400 hover:bg-white/5"}`}>
							<span className="text-[#ef4444]">{item.icon}</span>
							<span className="text-sm">{item.name}</span>
						</Link>
					);
				})}
			</nav>
		</aside>
	);
};

export default Sidebar;

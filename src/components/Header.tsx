import { Search, Bell, ChevronDown } from "lucide-react";

const Header = () => {
	return (
		<header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-40">
			{/* 1. Search Bar - Centered with specific width */}
			<div className="relative w-full max-w-md ml-4">
				<span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
					<Search size={18} />
				</span>
				<input type="text" placeholder="Search" className="w-full bg-[#f8fafc] border border-slate-200 rounded-xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" />
			</div>

			{/* 2. Action Icons & User Profile */}
			<div className="flex items-center gap-6">
				{/* Notification Bell with Red Dot */}
				<button className="relative text-slate-400 hover:text-slate-600 transition-colors">
					<Bell size={22} />
					<span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
				</button>

				{/* User Profile Container */}
				<div className="flex items-center gap-3 pl-6 border-l border-slate-100">
					<div className="text-right hidden sm:block">
						<p className="text-sm font-black text-slate-800 leading-tight">Mohamed</p>
					</div>
					<div className="relative">
						<img src="https://i.pravatar.cc/150?u=mohamed" alt="User" className="w-10 h-10 rounded-full object-cover border-2 border-slate-50" />
					</div>
					<button className="text-slate-400">
						<ChevronDown size={16} />
					</button>
				</div>
			</div>
		</header>
	);
};

export default Header;

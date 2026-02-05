// import ComplianceGauge from "../components/ComplianceGauge";
import { PerformanceAndReadiness } from "../components/PerformanceAndReadiness";
import PerspectiveLeaders from "../components/PerspectiveLeaders";
import ProgressStatus from "../components/ProgressStatus";
import ProjectTimeline from "../components/ProjectTimeline";
import RecentActivities from "../components/RecentActivities";
import Sidebar from "../components/Sidebar";
import StatCards from "../components/StatCards";

// Dashboard.tsx
const Dashboard = () => {
	return (
		<div className="flex bg-[#f8fafc] min-h-screen">
			<Sidebar />
			<main className="ml-64 flex-1 p-8 overflow-y-auto">
				{/* Top Search & User Profile */}
				<div className="flex justify-between items-center mb-6">
					<div className="relative w-96">
						<input className="w-full bg-white border border-slate-200 rounded-xl py-2 px-10 text-sm" placeholder="Search" />
						<span className="absolute left-3 top-2.5 text-slate-400">🔍</span>
					</div>
					<div className="flex items-center gap-4">
						<img src="/avatar-mohamed.jpg" className="w-8 h-8 rounded-full" alt="User" />
						<span className="text-sm font-bold text-slate-700">Mohamed ▾</span>
					</div>
				</div>
				<ProjectTimeline /> {/* 2026 Progress bar */}
				<StatCards /> {/* 78.65% KPI row */}
				<ProgressStatus /> {/* Detailed 10-column grid */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
					{/* <ComplianceGauge /> 65% Gauge */}
					<PerspectiveLeaders /> {/* Leader list */}
					<RecentActivities /> {/* Right-side feed */}
				</div>
				<PerformanceAndReadiness /> {/* The missing last section */}
			</main>
		</div>
	);
};
export default Dashboard;

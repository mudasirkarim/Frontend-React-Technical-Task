import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import DashboardContent from "../pages/DashboardContent";

const DashboardLayout = () => {
	return (
		// 'flex' keeps Sidebar and Main content side-by-side
		<div className="flex min-h-screen bg-[#f8fafc]">
			{/* Sidebar: Fixed width to prevent it from squishing or overlapping */}
			<Sidebar className="w-64 flex-shrink-0 h-screen sticky top-0 z-50 shadow-xl" />

			{/* Main Content: flex-1 takes up the remaining horizontal space */}
			<main className="flex-1 min-w-0 flex flex-col">
				<Header />
				<div className="p-8 overflow-y-auto">
					<DashboardContent />
				</div>
			</main>
		</div>
	);
};

export default DashboardLayout;

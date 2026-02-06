import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardContent from "./pages/DashboardContent";
import StrategicPlanning from "./pages/StrategicPlanning";

const App = () => (
	<Router>
		<div className="flex min-h-screen bg-[#f8fafc]">
			<Sidebar className="w-64 flex-shrink-0 h-screen sticky top-0" />
			<main className="flex-1 min-w-0 w-full flex flex-col">
				<Header />
				<div className="p-8 w-full mx-auto">
					<Routes>
						{/* Version 6 syntax works here */}
						<Route path="/" element={<DashboardContent />} />
						<Route path="/strategic-planning" element={<StrategicPlanning active_Tab="overview" />} />
						<Route path="/strategic-planning-evidence" element={<StrategicPlanning active_Tab="evidence" />} />
					</Routes>
				</div>
			</main>
		</div>
	</Router>
);
export default App;

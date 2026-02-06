import { useEffect, useState } from "react";
import EvidenceView from "./EvidenceView";
import OverviewTabContent from "./OverviewTabContent";

interface Props {
	active_Tab?: string;
}

const StrategicPlanningContent: React.FC<Props> = ({ active_Tab = "overview" }) => {
	const [activeTab, setActiveTab] = useState(active_Tab === "evidence" ? "evidence" : "overview");

	useEffect(() => {
		setActiveTab(active_Tab);
	}, [active_Tab]);

	return (
		<div className="w-full space-y-6">
			{/* Tab Selection */}
			<div className="flex bg-[#f1f5f9] w-fit p-1 rounded-xl">
				<button onClick={() => setActiveTab("overview")} className={`px-8 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === "overview" ? "bg-white text-[#1e2b44] shadow-sm" : "text-slate-400"}`}>
					Overview
				</button>
				<button onClick={() => setActiveTab("evidence")} className={`px-8 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === "evidence" ? "bg-white text-[#1e2b44] shadow-sm" : "text-slate-400"}`}>
					Evidence
				</button>
			</div>

			{/* Overview Tab Content */}
			{activeTab === "overview" && <OverviewTabContent />}

			{/* Evidence View Component */}
			{activeTab === "evidence" && <EvidenceView />}
		</div>
	);
};

export default StrategicPlanningContent;

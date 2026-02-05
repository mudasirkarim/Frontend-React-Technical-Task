import AuditReadinessGauge from "./AuditReadinessGauge";
import ComplianceGauge from "./ComplianceGauge";
import PerformanceChart from "./PerformanceChart";
import PerformanceLeaders from "./PerformanceLeaders";
import RecentActivities from "./RecentActivities";

// components/BottomGrid.tsx
const BottomGrid = () => (
	<div className="space-y-6">
		{/* Middle Row: 3 equal columns */}
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
			<ComplianceGauge score={65} />
			<PerformanceLeaders />
			<RecentActivities />
		</div>

		{/* Bottom Row: 2/3 bar chart and 1/3 audit readiness */}
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
			<div className="lg:col-span-2">
				<PerformanceChart />
			</div>
			<AuditReadinessGauge score={80} />
		</div>
	</div>
);
export default BottomGrid;

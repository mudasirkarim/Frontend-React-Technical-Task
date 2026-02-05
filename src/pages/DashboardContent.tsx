import ComplianceGauge from "../components/ComplianceGauge";
import PerformanceLeaders from "../components/PerformanceLeaders";
import ProgressStatus from "../components/ProgressStatus";
import ProjectTimeline from "../components/ProjectTimeline";
import RecentActivities from "../components/RecentActivities";
import StatCards from "../components/StatCards";
import PerformanceChart from "../components/PerformanceChart";
import AuditReadinessGauge from "../components/AuditReadinessGauge";

const DashboardContent = () => {
	return (
		// Inside DashboardContent.tsx
		<div className="space-y-6">
			{/* ROW 1: Project Timeline */}
			<ProjectTimeline />

			{/* ROW 2: Stat Cards */}
			<StatCards />

			{/* ROW 3: Progress Status Grid */}
			<ProgressStatus />

			{/* ROW 4: Gauges and Lists (3 Columns) */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				<ComplianceGauge score={65} />
				<PerformanceLeaders />
				<RecentActivities />
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* 2/3 Width for the 12-Month Performance Chart */}
				<div className="lg:col-span-2">
					<PerformanceChart />
				</div>

				{/* 1/3 Width for the Audit Readiness Gauge */}
				<div className="lg:col-span-1">
					<AuditReadinessGauge score={80} />
				</div>
			</div>
		</div>
	);
};

export default DashboardContent;

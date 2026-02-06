import React from "react";
import { ArrowLeft, FileText, Clock, RotateCcw, CheckCircle } from "lucide-react";
import StrategicPlanningContent from "../components/StrategicPlanningContent";
import { Link } from "react-router-dom";

// Define clear structures for your dashboard elements
interface StatCardProps {
	icon: React.ReactNode;
	val: string;
	label: string;
}

interface Strategic_Props {
	active_Tab: string;
}

const StrategicPlanning = (props: Strategic_Props) => {
	return (
		<div className="w-full flex flex-col gap-8 animate-in fade-in duration-700">
			{/* 1. Header Navigation */}
			<div className="flex items-center gap-3 text-[#1e2b44] mb-2">
				<ArrowLeft size={18} className="cursor-pointer" />
				<Link to="/" className="text-sm font-black tracking-tight">
					Dashboard
				</Link>
			</div>

			{/* 2. Full-Width Hero Card */}
			<div className="w-full bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm flex justify-between items-center">
				<div className="flex flex-col gap-4">
					<span className="w-fit bg-slate-50 text-slate-400 text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">Strategy & Planning</span>
					<h1 className="text-3xl font-black text-[#1e2b44] tracking-tight">Digital Transformation Strategic Planning</h1>
					<p className="text-slate-400 text-sm max-w-2xl leading-relaxed font-medium">Develop Comprehensive Strategic Plans For Digital Transformation Aligned With Organizational Goals</p>
				</div>
				{/* Progress Circle */}
				<div className="relative w-24 h-24 flex items-center justify-center rounded-full border-[8px] border-[#22c55e]">
					<span className="text-lg font-black text-[#1e2b44]">100%</span>
				</div>
			</div>

			{/* 3. Stats Grid (4 Columns) */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				<StatCard icon={<FileText />} val="4" label="Total Evidence" />
				<StatCard icon={<Clock />} val="3" label="Under Review Evidence" />
				<StatCard icon={<RotateCcw />} val="2" label="In Progress Evidence" />
				<StatCard icon={<CheckCircle />} val="1" label="Completed Evidence" />
			</div>

			<StrategicPlanningContent active_Tab={props.active_Tab} />
		</div>
	);
};

// --- Sub-Components to ensure consistency ---

const StatCard = ({ icon, val, label }: StatCardProps) => (
	<div className="bg-white p-8 rounded-[32px] border border-slate-100 flex items-center gap-6">
		<div className="p-4 bg-slate-50 rounded-2xl text-[#ef4444]">{icon}</div>
		<div>
			<div className="text-2xl font-black text-[#1e2b44]">{val}</div>
			<div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{label}</div>
		</div>
	</div>
);

export default StrategicPlanning;

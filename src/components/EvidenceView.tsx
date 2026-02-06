/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Send } from "lucide-react";

interface DocumentItem {
	number: string;
	name: string;
	lead: string;
	preparer: string;
	date: string;
	dueDate: string;
	status: "Approved" | "Pending Review";
}

interface ActivityItem {
	text: string;
	time: string;
}
const EvidenceView: React.FC = () => {
	const documents: DocumentItem[] = [
		{ number: "5.4.1.1", name: "Digital_Transformation_Plan.Pdf", lead: "Ahmed Khaled", preparer: "Ahmed Khaled", date: "2025-08-01", dueDate: "2025-08-01", status: "Approved" },
		{ number: "5.4.1.2", name: "KPI_Framework.Xlsx", lead: "Mona Hamed", preparer: "Mona Hamed", date: "2025-08-01", dueDate: "2025-08-01", status: "Pending Review" },
		{ number: "5.4.1.3", name: "Roadmap_Version1.Docx", lead: "Rami AlSharif", preparer: "Rami AlSharif", date: "2025-08-01", dueDate: "2025-08-01", status: "Pending Review" },
	];

	const activities: ActivityItem[] = [
		{ text: "Roadmap_Version1.Docx Uploaded By Rami AlSharif", time: "5 Mins Ago" },
		{ text: "KPI_Framework.Xlsx Uploaded By Mona Hamed", time: "20 Mins Ago" },
		{ text: "Digital_Transformation_Plan.Pdf Approved By Advisory Team", time: "1 Hour Ago" },
	];

	return (
		<div className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
			{/* Evidence Table Card */}
			<div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="bg-slate-50/50 border-b border-slate-100">
							{["Document Number", "Document Name", "Document Lead", "Document Preparer", "Date", "Due Date", "Status"].map((head) => (
								<th key={head} className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-wider">
									<div className="flex items-center gap-2">
										{head} <span className="text-[8px]">⇅</span>
									</div>
								</th>
							))}
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-50">
						{documents.map((doc, idx) => (
							<tr key={idx} className="hover:bg-slate-50/30 transition-colors">
								<td className="p-5 text-sm font-bold text-slate-600">{doc.number}</td>
								<td className="p-5 text-sm font-bold text-blue-500">{doc.name}</td>
								<td className="p-5 text-sm font-bold text-slate-600">{doc.lead}</td>
								<td className="p-5 text-sm font-bold text-slate-600">{doc.preparer}</td>
								<td className="p-5 text-sm font-bold text-slate-600">{doc.date}</td>
								<td className="p-5 text-sm font-bold text-slate-600">{doc.dueDate}</td>
								<td className="p-5">
									<span className={`px-4 py-1.5 rounded-full text-[10px] font-black ${doc.status === "Approved" ? "bg-green-50 text-green-500" : "bg-orange-50 text-orange-400"}`}>{doc.status}</span>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{/* Bottom Grid: Comments & Recent Activities */}
			<div className="grid grid-cols-3 gap-6">
				{/* Comments Section */}
				<div className="col-span-2 bg-white rounded-[32px] border border-slate-100 p-8 shadow-sm">
					<h3 className="font-black text-[#1e2b44] mb-6">Comments</h3>
					<div className="space-y-4 mb-6">
						<CommentItem author="Sara Ibrahim" initial="E" date="2025-08-05" text="Ensure The Plan Includes A Clear Governance Model." />
						<CommentItem author="Mona Hamed" initial="M" date="2025-08-05" text="Ensure The Plan Includes A Clear Governance Model." />
					</div>
					<div className="relative">
						<textarea className="w-full bg-slate-50 rounded-2xl p-4 text-sm border-none focus:ring-1 focus:ring-slate-200 min-h-[120px]" placeholder="Write your comment..." />
						<button className="absolute bottom-4 right-4 bg-[#1e2b44] text-white px-6 py-2 rounded-xl flex items-center gap-2 text-xs font-bold">
							<Send size={14} /> Post Comment
						</button>
					</div>
				</div>

				{/* Recent Activities Section */}
				<div className="bg-white rounded-[32px] border border-slate-100 p-8 shadow-sm">
					<h3 className="font-black text-[#1e2b44] mb-6">Recent Activities</h3>
					<ul className="space-y-8">
						{activities.map((act, i) => (
							<li key={i} className="flex gap-4 relative">
								<div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
								<div className="flex flex-col gap-1">
									<p className="text-[12px] font-bold text-[#1e2b44] leading-tight">{act.text}</p>
									<span className="text-[10px] text-slate-400 font-bold">{act.time}</span>
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
};

const CommentItem = ({ author, initial, date, text }: any) => (
	<div className="p-4 border border-slate-100 rounded-2xl flex gap-4">
		<div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-black text-xs">{initial}</div>
		<div className="flex-1">
			<div className="flex justify-between items-center mb-1">
				<span className="text-sm font-black text-[#1e2b44]">{author}</span>
				<span className="text-[10px] text-slate-400 font-bold">{date}</span>
			</div>
			<p className="text-xs text-slate-500 font-medium">{text}</p>
		</div>
	</div>
);


export default EvidenceView;

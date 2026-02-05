// components/RecentActivities.tsx
const RecentActivities = () => (
	<div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full">
		<h3 className="font-bold text-slate-800 text-sm mb-6">Recent Activities</h3>
		<div className="space-y-6">
			{[
				{ t: 'Document "Strategy_Review.Pdf" Was Uploaded By Ahmed Khaled', time: "5 Mins Ago" },
				{ t: 'Task "Review Compliance Files" Was Assigned To Mona Hamed', time: "20 Mins Ago" },
				{ t: 'New Criterion "5.3 Digital Identity" Was Created By Admin', time: "1 Hour Ago" },
			].map((act, i) => (
				<div key={i} className="flex gap-3">
					<div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
					<div>
						<p className="text-xs font-bold text-slate-700 leading-relaxed">{act.t}</p>
						<p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{act.time}</p>
					</div>
				</div>
			))}
		</div>
	</div>
);
export default RecentActivities;

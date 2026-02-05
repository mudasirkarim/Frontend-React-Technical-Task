export type ProgressStatus = "completed" | "in-progress" | "not-started" | "delayed" | "partial" | "full";

export interface PerspectiveData {
	title: string;
	percentage: number;
	subCategories: SubCategory[];
}

interface SubCategory {
	name: string;
	items: Item[];
}

interface Item {
	id: number;
	status: "completed" | "in-progress" | "delayed" | "not-started" | "partial" | "full" | "fully-uploaded";
}

interface Perspective {
	title: string;
	percentage: number;
	subCategories: SubCategory[];
}

export const PerspectiveCard: React.FC<{ data: Perspective }> = ({ data }) => {
	return (
		<div className="flex flex-col gap-4 min-w-[180px]">
			{/* Header */}
			<div className="bg-[#1e293b] text-white p-4 rounded-lg text-center">
				<h3 className="text-xs font-bold uppercase tracking-wider mb-1">{data.title}</h3>
				<p className="text-lg font-bold">{data.percentage}%</p>
			</div>

			{/* Sub-categories */}
			{data.subCategories.map((sub: SubCategory, i: number) => (
				<div key={i} className="bg-slate-50 p-3 rounded-lg border border-slate-100 min-h-[100px]">
					<h4 className="text-[10px] font-bold text-slate-500 mb-3 text-center uppercase">{sub.name}</h4>
					<div className="flex flex-wrap gap-2 justify-center">
						{sub.items.map((item: Item) => (
							<span
								key={item.id}
								className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] text-white font-bold
            ${item.status === "completed" ? "bg-emerald-500" : item.status === "in-progress" ? "bg-amber-500" : item.status === "delayed" ? "bg-red-500" : "bg-slate-300"}
            `}>
								{item.id}
							</span>
						))}
					</div>
				</div>
			))}
		</div>
	);
};

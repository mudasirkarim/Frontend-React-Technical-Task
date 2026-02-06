// types.ts
export type ProgressStatus = "not-started" | "in-progress" | "completed" | "partial" | "full" | "delayed";

export interface Item {
	id: number;
	status: ProgressStatus;
}

export interface SubCategory {
	name: string;
	items: Item[];
}

export interface PerspectiveData {
	title: string;
	percentage: number;
	subCategories: SubCategory[];
}

// ProgressGrid.tsx
import React from "react";
import { PerspectiveCard } from "./PerspectiveCard";

const dashboardData: PerspectiveData[] = [
	{
		title: "Strategy And Planning",
		percentage: 97.78,
		subCategories: [
			{
				name: "Digital Transformation",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "completed" as const },
					{ id: 3, status: "completed" as const },
				],
			},
			{
				name: "Digital Governance",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "completed" as const },
					{ id: 3, status: "in-progress" as const },
				],
			},
			{
				name: "Enterprise Architecture",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "completed" as const },
					{ id: 3, status: "completed" as const },
					{ id: 4, status: "completed" as const },
				],
			},
		],
	},
	{
		title: "Organization And Culture",
		percentage: 70.83,
		subCategories: [
			{
				name: "Digital Culture And Environment",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "completed" as const },
				],
			},
			{
				name: "Leadership Development",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "completed" as const },
					{ id: 3, status: "completed" as const },
					{ id: 4, status: "completed" as const },
				],
			},
			{
				name: "Skills & Capacity Building",
				items: [
					{ id: 1, status: "in-progress" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "in-progress" as const },
				],
			},
		],
	},
	{
		title: "Information Technology",
		percentage: 75.0,
		subCategories: [
			{
				name: "Support Systems",
				items: [
					{ id: 1, status: "full" as const },
					{ id: 2, status: "completed" as const },
					{ id: 3, status: "completed" as const },
					{ id: 4, status: "completed" as const },
					{ id: 5, status: "completed" as const },
				],
			},
		],
	},
	{
		title: "Organization And Culture",
		percentage: 70.83,
		subCategories: [
			{
				name: "Digital Culture And Environment",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "completed" as const },
				],
			},
			{
				name: "Leadership Development",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "completed" as const },
					{ id: 3, status: "completed" as const },
					{ id: 4, status: "completed" as const },
				],
			},
			{
				name: "Skills & Capacity Building",
				items: [
					{ id: 1, status: "in-progress" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "in-progress" as const },
				],
			},
		],
	},
	{
		title: "Organization And Culture",
		percentage: 70.83,
		subCategories: [
			{
				name: "Digital Culture And Environment",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "completed" as const },
				],
			},
			{
				name: "Leadership Development",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "completed" as const },
					{ id: 3, status: "completed" as const },
					{ id: 4, status: "completed" as const },
				],
			},
			{
				name: "Skills & Capacity Building",
				items: [
					{ id: 1, status: "in-progress" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "in-progress" as const },
				],
			},
		],
	},
	{
		title: "Organization And Culture",
		percentage: 70.83,
		subCategories: [
			{
				name: "Digital Culture And Environment",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "completed" as const },
				],
			},
			{
				name: "Leadership Development",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "completed" as const },
					{ id: 3, status: "completed" as const },
					{ id: 4, status: "completed" as const },
				],
			},
			{
				name: "Skills & Capacity Building",
				items: [
					{ id: 1, status: "in-progress" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "in-progress" as const },
				],
			},
		],
	},
	{
		title: "Organization And Culture",
		percentage: 70.83,
		subCategories: [
			{
				name: "Digital Culture And Environment",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "completed" as const },
				],
			},
			{
				name: "Leadership Development",
				items: [
					{ id: 1, status: "completed" as const },
					{ id: 2, status: "completed" as const },
					{ id: 3, status: "completed" as const },
					{ id: 4, status: "completed" as const },
				],
			},
			{
				name: "Skills & Capacity Building",
				items: [
					{ id: 1, status: "in-progress" as const },
					{ id: 2, status: "in-progress" as const },
					{ id: 3, status: "in-progress" as const },
				],
			},
		],
	},
	// Continue this pattern for all 10 columns shown in the image
];

const ProgressGrid: React.FC = () => {
	return (
		<div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
			{dashboardData.map((data, idx) => (
				<PerspectiveCard key={idx} data={data} />
			))}
		</div>
	);
};
export default ProgressGrid;

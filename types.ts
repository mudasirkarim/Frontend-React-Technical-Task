// types.ts
export interface Perspective {
	title: string;
	percentage: number;
	subCategories: {
		name: string;
		items: { id: number; status: "completed" | "in-progress" | "not-started" | "delayed" | "partial" | "full" }[];
	}[];
}

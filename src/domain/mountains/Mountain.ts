export interface Mountain {
	id: string;
	name: string;
	elevation: number;
	coordinates: [number, number]; // [Latitude, Longitude]
	visitedDate: string;
	ascentCount?: number;
}

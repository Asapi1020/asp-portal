export interface MusicRecommendation {
	id: string;
	title: string;
	artist: string;
	description: string;
	youtubeEmbedId: string;
}

export interface MusicGenreCategory {
	id: string;
	label: string;
	description: string;
	items: MusicRecommendation[];
}

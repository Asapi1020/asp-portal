import { Box, Card, CardContent, CardMedia, Container, Grid, Tab, Tabs, Typography } from "@mui/material";
import { RECOMMENDED_MUSIC_GENRES } from "@this/data/recommendedMusicList";
import React from "react";
import { YouTubeEmbed } from "../../components/YouTubeEmbed";

export const RecommendedMusic: React.FC = () => {
	const [activeTab, setActiveTab] = React.useState<number>(0);

	const handleTabChange = (_: React.SyntheticEvent, newValue: number): void => {
		setActiveTab(newValue);
	};

	const currentGenre = RECOMMENDED_MUSIC_GENRES[activeTab];

	return (
		<Container>
			<Box component="section">
				<Typography component="h2" variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
					おすすめの音楽
				</Typography>
				<Typography variant="body1" color="text.secondary" paragraph>
					ジャンル別のおすすめ楽曲と解説です。
				</Typography>

				{/* Genre Tabs */}
				<Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
					<Tabs value={activeTab} onChange={handleTabChange} aria-label="Music genre tabs">
						{RECOMMENDED_MUSIC_GENRES.map((genre, index) => (
							<Tab key={genre.id} label={genre.label} id={`music-tab-${index}`} />
						))}
					</Tabs>
				</Box>

				{/* Genre Description */}
				{currentGenre && (
					<Box sx={{ mb: 4 }}>
						<Typography variant="body1" sx={{ color: "text.primary", mb: 3 }}>
							{currentGenre.description}
						</Typography>

						{/* Recommendation Items */}
						<Grid container spacing={3}>
							{currentGenre.items.map((music) => (
								<Grid size={{ xs: 12, sm: 6, md: 4 }} key={music.id}>
									<Card variant="outlined" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
										<CardMedia>
											<YouTubeEmbed embedId={music.youtubeEmbedId} title={music.title} />
										</CardMedia>
										<CardContent sx={{ flexGrow: 1 }}>
											<Typography variant="h6" component="h3" sx={{ fontSize: "1.1rem", fontWeight: "bold" }}>
												{music.title}
											</Typography>
											<Typography variant="subtitle2" color="text.secondary" gutterBottom>
												{music.artist}
											</Typography>
											<Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 2 }}>
												{music.description}
											</Typography>
										</CardContent>
									</Card>
								</Grid>
							))}
						</Grid>
					</Box>
				)}
			</Box>
		</Container>
	);
};

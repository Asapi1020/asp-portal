import { Box, Card, CardActionArea, CardContent, Container, Divider, Grid, Paper, Typography } from "@mui/material";
import type React from "react";

// Types
type NavigationSection = {
	id: string;
	title: string;
	subtitle: string;
	description: string;
	tags: readonly string[];
	path: string;
};

// Data
const NAVIGATION_SECTIONS: readonly NavigationSection[] = [
	{
		id: "electone",
		title: "エレクトーンの経験",
		subtitle: "音楽経験・活動実績",
		description:
			"2006年から2024年までの約18年間にわたるヤマハ音楽教室での学習歴や、各時期の演奏イベント、実際の演奏動画・音源を掲載しています。",
		tags: ["2006-2024", "ヤマハ音楽教室", "演奏動画", "アンサンブル/ソロ"],
		path: "/music/electone",
	},
	{
		id: "recommendations",
		title: "おすすめの音楽",
		subtitle: "音楽紹介",
		description: "ジャンル別にお気に入りの楽曲や解説、参考リンクをまとめています。",
		tags: ["ジャズ", "クラシック", "J-POP / ロック", "YouTubeリンク"],
		path: "/music/recommend",
	},
];

export const MusicHome: React.FC = () => {
	return (
		<Container maxWidth="lg" sx={{ py: 4 }}>
			{/* Page Header */}
			<Box sx={{ mb: 4, textAlign: "center" }}>
				<Typography component="h1" variant="h3" gutterBottom sx={{ fontWeight: "bold" }}>
					Music Portofolio
				</Typography>
				<Typography variant="subtitle1" color="text.secondary">
					これまでの演奏活動記録と、ジャンル別のおすすめ音楽コレクションです。
				</Typography>
			</Box>

			<Divider sx={{ my: 4 }} />

			{/* Navigation Cards Section */}
			<Grid container spacing={4}>
				{NAVIGATION_SECTIONS.map((section) => (
					<Grid size={{ xs: 12, md: 6 }} key={section.id}>
						<Card
							variant="outlined"
							sx={{
								height: "100%",
								transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
								"&:hover": {
									transform: "translateY(-4px)",
									boxShadow: 4,
								},
							}}
						>
							<CardActionArea
								component="a"
								href={section.path}
								sx={{ height: "100%", p: 2, display: "flex", flexDirection: "column", alignItems: "stretch" }}
							>
								<CardContent sx={{ flexGrow: 1 }}>
									<Typography variant="caption" color="primary.main" sx={{ fontWeight: "bold" }}>
										{section.subtitle}
									</Typography>
									<Typography variant="h4" component="h2" sx={{ fontWeight: "bold", mt: 0.5, mb: 2 }}>
										{section.title}
									</Typography>
									<Typography variant="body1" color="text.secondary" paragraph>
										{section.description}
									</Typography>

									{/* Tag Badges */}
									<Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
										{section.tags.map((tag) => (
											<Paper
												key={tag}
												variant="outlined"
												sx={{
													px: 1.5,
													py: 0.5,
													fontSize: "0.75rem",
													color: "text.secondary",
													backgroundColor: "action.hover",
												}}
											>
												{tag}
											</Paper>
										))}
									</Box>
								</CardContent>

								<Box sx={{ p: 2, pt: 0, textAlign: "right" }}>
									<Typography variant="subtitle2" color="primary" sx={{ fontWeight: "bold" }}>
										ページを見る &rarr;
									</Typography>
								</Box>
							</CardActionArea>
						</Card>
					</Grid>
				))}
			</Grid>
		</Container>
	);
};

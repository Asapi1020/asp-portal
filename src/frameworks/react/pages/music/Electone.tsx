import { Box, Chip, Container, Grid, Link, Paper, Typography } from "@mui/material";
import { ELECTONE_HISTORIES } from "@this/data/electoneHistories";
import type React from "react";
import { YouTubeEmbed } from "../../components/YouTubeEmbed";

export const ElectonePage: React.FC = () => {
	return (
		<Container maxWidth="lg" sx={{ py: 4 }}>
			<Box component="section" sx={{ mb: 8 }}>
				<Typography component="h2" variant="h3" gutterBottom sx={{ fontWeight: "bold" }}>
					エレクトーンの経験 (2006 - 2024)
				</Typography>
				<Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
					2006年から2024年までヤマハ音楽教室にてエレクトーンを習得。各時期の演奏イベントや楽曲実績の記録です。
				</Typography>

				{/* History List */}
				<Grid container spacing={3}>
					{ELECTONE_HISTORIES.map((history) => (
						<Grid size={{ xs: 12 }} key={`${history.year}-${history.songTitle}`}>
							<Paper variant="outlined" sx={{ p: 3 }}>
								<Grid container spacing={2}>
									<Grid size={{ xs: 12, md: history.youtubeEmbedId ? 7 : 12 }}>
										<Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
											<Chip label={history.year} color="primary" size="small" />
											<Typography variant="subtitle2" color="text.secondary">
												{history.event}
											</Typography>
										</Box>

										<Typography variant="h6" component="h3" sx={{ fontWeight: "bold", mb: 1 }}>
											{history.songTitle}
										</Typography>

										<Typography variant="body2" color="text.secondary" paragraph>
											{history.description}
										</Typography>

										{/* 演奏動画がなく、参考リンクがある場合の表示 */}
										{!history.youtubeEmbedId && history.referenceUrl && (
											<Box sx={{ mt: 1 }}>
												<Link
													href={history.referenceUrl}
													target="_blank"
													rel="noopener noreferrer"
													underline="hover"
													variant="body2"
													sx={{ fontWeight: "bold" }}
												>
													{history.referenceText || "参考音源リンク（YouTube）"} ↗
												</Link>
											</Box>
										)}
									</Grid>

									{/* 演奏動画がある場合の埋め込み表示 */}
									{history.youtubeEmbedId && (
										<Grid size={{ xs: 12, md: 5 }}>
											<YouTubeEmbed embedId={history.youtubeEmbedId} title={`${history.year} ${history.songTitle}`} />
										</Grid>
									)}
								</Grid>
							</Paper>
						</Grid>
					))}
				</Grid>
			</Box>
		</Container>
	);
};

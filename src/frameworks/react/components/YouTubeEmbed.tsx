import { Box } from "@mui/material";
import type { JSX } from "react";

export const YouTubeEmbed = ({ embedId, title }: { embedId: string; title: string }): JSX.Element => {
	return (
		<Box
			sx={{
				position: "relative",
				paddingTop: "56.25%" /* 16:9 Aspect Ratio */,
				height: 0,
				overflow: "hidden",
				borderRadius: 1,
			}}
		>
			<Box
				component="iframe"
				src={`https://www.youtube.com/embed/${embedId}`}
				title={title}
				sx={{
					position: "absolute",
					top: 0,
					left: 0,
					width: "100%",
					height: "100%",
					border: 0,
				}}
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
				allowFullScreen
			/>
		</Box>
	);
};

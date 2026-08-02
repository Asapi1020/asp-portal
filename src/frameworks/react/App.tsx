import { type JSX, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { RootLayout } from "./layouts/RootLayout";
import {
	About,
	ArticleDetails,
	ArticleList,
	ElectonePage,
	Game,
	Home,
	MountainProfileMap,
	MusicHome,
	NewsDetails,
	NewsList,
	NotFound,
	ProgrammingProfileHome,
	RecommendedMusic,
} from "./pages";
import "leaflet/dist/leaflet.css";

export const App = (): JSX.Element => {
	return (
		<>
			<ScrollToTop />
			<Routes>
				<Route path="/" element={<RootLayout />}>
					<Route index element={<Home />} />
					<Route path="/about" element={<About />} />
					<Route path="/news" element={<NewsList />} />
					<Route path="/news/:id" element={<NewsDetails />} />
					<Route path="/articles" element={<ArticleList />} />
					<Route path="/articles/:id" element={<ArticleDetails />} />
					<Route path="/game" element={<Game />} />
					<Route path="/programming" element={<ProgrammingProfileHome />} />
					<Route path="/mountain" element={<MountainProfileMap />} />
					<Route path="/music" element={<MusicHome />} />
					<Route path="/music/electone" element={<ElectonePage />} />
					<Route path="/music/recommend" element={<RecommendedMusic />} />
					<Route path="*" element={<NotFound />} />
				</Route>
			</Routes>
		</>
	);
};

const ScrollToTop = (): null => {
	const { pathname } = useLocation();

	// biome-ignore lint/correctness/useExhaustiveDependencies: 不明なエラー
	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);

	return null;
};

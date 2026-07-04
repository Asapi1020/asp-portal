import {
	Alert,
	Box,
	CircularProgress,
	Container,
	Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TableSortLabel,
	Typography,
} from "@mui/material";
import { climbedMountains } from "@this/data/mountainList";
import type { Mountain } from "@this/domain/mountains";
import L from "leaflet";
import { type JSX, useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, Tooltip, useMapEvents } from "react-leaflet";
import { GridBackground } from "../../components/Background";

interface EdgeIndicator {
	mountain: Mountain;
	position: [number, number];
	angle: number;
}

type Order = "asc" | "desc";
type SortableKeys = keyof Omit<Mountain, "id" | "coordinates">;

interface HeadCell {
	constId: SortableKeys;
	label: string;
	align: "left" | "right" | "center";
}

const HEAD_CELLS: readonly HeadCell[] = [
	{ constId: "name", label: "名前", align: "left" },
	{ constId: "elevation", label: "標高 (m)", align: "right" },
	{ constId: "visitedDate", label: "最初に登った日", align: "center" },
	{ constId: "ascentCount", label: "登頂回数", align: "right" },
];

const createCustomIcon = (): L.DivIcon => {
	return L.divIcon({
		html: `
            <div style="position: relative; width: 24px; height: 24px; display: flex; justify-content: center; align-items: center;">
                <div style="position: absolute; width: 24px; height: 24px; background-color: #e53935; border-radius: 50%; opacity: 0.3;"></div>
                <div style="position: absolute; width: 12px; height: 12px; background-color: #e53935; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 0 4px rgba(0,0,0,0.3);"></div>
            </div>
        `,
		className: "custom-mountain-marker",
		iconSize: [24, 24],
		iconAnchor: [12, 12],
	});
};

const createEdgeIcon = (angle: number): L.DivIcon => {
	return L.divIcon({
		html: `
            <div style="position: relative; width: 32px; height: 32px; display: flex; justify-content: center; align-items: center; cursor: pointer;">
                <div style="position: absolute; width: 32px; height: 32px; background-color: #e53935; border-radius: 50%; opacity: 0.2; box-shadow: 0 0 6px rgba(0,0,0,0.4);"></div>
                <div style="transform: rotate(${angle}deg); color: #e53935; font-size: 16px; font-weight: bold; display: flex; justify-content: center; align-items: center; line-height: 1;">
                    ▲
                </div>
            </div>
        `,
		className: "custom-edge-marker",
		iconSize: [32, 32],
		iconAnchor: [16, 16],
	});
};

interface MapEdgeIndicatorsProps {
	readonly mountains: readonly Mountain[];
	readonly targetMountain: Mountain | null;
}

// --- Sub-component to process bounds, render edge marks, and handle centering ---
const MapEdgeIndicators = ({ mountains, targetMountain }: MapEdgeIndicatorsProps): JSX.Element => {
	const [indicators, setIndicators] = useState<readonly EdgeIndicator[]>([]);

	const map = useMapEvents({
		moveend: (): void => updateIndicators(),
		zoomend: (): void => updateIndicators(),
	});

	const updateIndicators = (): void => {
		const bounds = map.getBounds();
		const northEast = bounds.getNorthEast();
		const southWest = bounds.getSouthWest();
		const nextIndicators: EdgeIndicator[] = [];

		for (const mountain of mountains) {
			const [lat, lng] = mountain.coordinates;
			const isVisible = bounds.contains(L.latLng(lat, lng));

			if (!isVisible) {
				const latPadding = (northEast.lat - southWest.lat) * 0.05;
				const lngPadding = (northEast.lng - southWest.lng) * 0.05;

				const minLat = southWest.lat + latPadding;
				const maxLat = northEast.lat - latPadding;
				const minLng = southWest.lng + lngPadding;
				const maxLng = northEast.lng - lngPadding;

				const edgeLat = Math.max(minLat, Math.min(maxLat, lat));
				const edgeLng = Math.max(minLng, Math.min(maxLng, lng));

				const dLat = lat - edgeLat;
				const dLng = lng - edgeLng;
				const angle = (Math.atan2(dLng, dLat) * 180) / Math.PI;

				nextIndicators.push({
					mountain,
					position: [edgeLat, edgeLng],
					angle,
				});
			}
		}

		setIndicators(nextIndicators);
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: updateIndicators depends on map bounds via map instance implicitly
	useEffect(() => {
		updateIndicators();
	}, [mountains]);

	// Handle map flying when a table row is clicked
	useEffect(() => {
		if (targetMountain) {
			window.scrollTo({
				top: 0,
				behavior: "smooth",
			});

			map.flyTo(targetMountain.coordinates, Math.max(map.getZoom(), 10), {
				animate: true,
				duration: 1.0,
			});
		}
	}, [targetMountain, map]);

	const handleEdgeClick = (coordinates: [number, number]): void => {
		map.flyTo(coordinates, map.getZoom(), {
			animate: true,
			duration: 1.0,
		});
	};

	return (
		<>
			{indicators.map((ind) => (
				<Marker
					key={`edge-${ind.mountain.id}`}
					position={ind.position}
					icon={createEdgeIcon(ind.angle)}
					eventHandlers={{
						click: (): void => handleEdgeClick(ind.mountain.coordinates),
					}}
				>
					<Tooltip direction="auto" opacity={0.95}>
						<Box sx={{ p: 0.5 }}>
							<Typography variant="subtitle2" sx={{ fontWeight: "bold", margin: 0, color: "#111" }}>
								{ind.mountain.name} (画面外 - クリックで移動)
							</Typography>
							<Typography variant="body2" sx={{ margin: "4px 0 0 0", color: "#555" }}>
								標高: {ind.mountain.elevation}m
							</Typography>
							<Typography variant="body2" sx={{ margin: "2px 0 0 0", color: "#555" }}>
								登頂回数: {ind.mountain.ascentCount ?? 1}回
							</Typography>
						</Box>
					</Tooltip>
				</Marker>
			))}
		</>
	);
};

// --- Main Map Component ---
export const MountainProfileMap = (): JSX.Element => {
	const [mapReady, setMapReady] = useState<boolean>(false);
	const [order, setOrder] = useState<Order>("desc");
	const [orderBy, setOrderBy] = useState<SortableKeys>("elevation");
	const [selectedMountain, setSelectedMountain] = useState<Mountain | null>(null);

	useEffect(() => {
		setMapReady(true);
	}, []);

	const handleRequestSort = (property: SortableKeys): void => {
		const isAsc = orderBy === property && order === "asc";
		setOrder(isAsc ? "desc" : "asc");
		setOrderBy(property);
	};

	const sortedMountains = useMemo(() => {
		const getSortableValue = (mountain: Mountain): number | string =>
			orderBy === "ascentCount" ? (mountain[orderBy] ?? 1) : mountain[orderBy];

		const direction = order === "asc" ? 1 : -1;

		const comparator = (a: Mountain, b: Mountain): number => {
			const aValue = getSortableValue(a);
			const bValue = getSortableValue(b);

			if (aValue === undefined || bValue === undefined || aValue === bValue) {
				return 0;
			}

			return aValue > bValue ? direction : -direction;
		};

		return [...climbedMountains].sort(comparator);
	}, [order, orderBy]);

	if (!mapReady) {
		return (
			<Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
				<CircularProgress />
			</Box>
		);
	}

	const markerIcon = createCustomIcon();

	return (
		<Container>
			<Box
				sx={{
					position: "relative",
					width: "100%",
					height: "calc(100vh - 64px - 24px * 2)",
					minHeight: "500px",
					backgroundColor: "#f5f5f5",
					overflow: "hidden",
				}}
			>
				<GridBackground />

				{/* Floating UI Panel */}
				<Box
					sx={{
						position: "absolute",
						top: 8,
						left: 64,
						height: "auto",
						zIndex: 1000,
						backgroundColor: "rgba(255, 255, 255, 0.9)",
						backdropFilter: "blur(4px)",
						padding: "12px 16px",
						borderRadius: 2,
						boxShadow: "0px 2px 8px rgba(0,0,0,0.15)",
						pointerEvents: "auto",
					}}
				>
					<Typography variant="h6" component="div" sx={{ fontWeight: "bold", color: "#333" }}>
						これまでに登った山
					</Typography>
				</Box>

				{/* Fullscreen Leaflet Map implementation */}
				<MapContainer
					center={[37.5, 138.0]}
					zoom={6}
					minZoom={5}
					maxZoom={18}
					scrollWheelZoom={true}
					style={{ width: "100%", height: "100%" }}
				>
					<TileLayer
						attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
						url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png"
					/>

					{/* 1. Visible Mountains Markers */}
					{climbedMountains.map((mountain) => (
						<Marker key={mountain.id} position={mountain.coordinates} icon={markerIcon}>
							<Tooltip direction="top" offset={[0, -10]} opacity={0.95}>
								<Box sx={{ p: 0.5 }}>
									<Typography variant="subtitle2" sx={{ fontWeight: "bold", margin: 0, color: "#111" }}>
										{mountain.name}
									</Typography>
									<Typography variant="body2" sx={{ margin: "4px 0 0 0", color: "#555" }}>
										標高: {mountain.elevation}m
									</Typography>
									<Typography variant="body2" sx={{ margin: "2px 0 0 0", color: "#555" }}>
										最初に登った日: {mountain.visitedDate}
									</Typography>
									<Typography variant="body2" sx={{ margin: "2px 0 0 0", color: "#555" }}>
										登頂回数: {mountain.ascentCount ?? 1}回
									</Typography>
								</Box>
							</Tooltip>
						</Marker>
					))}

					{/* 2. 動的に表示するポップアップ (テーブルクリック時に表示) */}
					{selectedMountain && (
						<Popup
							position={selectedMountain.coordinates}
							offset={[0, -10]}
							eventHandlers={{
								remove: (): void => {
									setSelectedMountain(null);
								},
							}}
						>
							<Box sx={{ p: 0.5 }}>
								<Typography variant="subtitle2" sx={{ fontWeight: "bold", margin: 0, color: "#111" }}>
									{selectedMountain.name}
								</Typography>
								<Typography variant="body2" sx={{ margin: "4px 0 0 0", color: "#555" }}>
									標高: {selectedMountain.elevation}m
								</Typography>
								<Typography variant="body2" sx={{ margin: "2px 0 0 0", color: "#555" }}>
									最初に登った日: {selectedMountain.visitedDate}
								</Typography>
								<Typography variant="body2" sx={{ margin: "2px 0 0 0", color: "#555" }}>
									登頂回数: {selectedMountain.ascentCount ?? 1}回
								</Typography>
							</Box>
						</Popup>
					)}

					{/* 3. Side Indicators Component with Center Transition Capability */}
					<MapEdgeIndicators mountains={climbedMountains} targetMountain={selectedMountain} />
				</MapContainer>
			</Box>

			<TableContainer component={Paper} sx={{ maxWidth: "100%", overflowX: "auto", mt: 4 }}>
				<Table aria-label="mountain data table">
					<TableHead>
						<TableRow>
							{HEAD_CELLS.map((headCell) => (
								<TableCell
									key={headCell.constId}
									align={headCell.align}
									sortDirection={orderBy === headCell.constId ? order : false}
								>
									<TableSortLabel
										active={orderBy === headCell.constId}
										direction={orderBy === headCell.constId ? order : "asc"}
										onClick={(): void => {
											handleRequestSort(headCell.constId);
										}}
									>
										{headCell.label}
									</TableSortLabel>
								</TableCell>
							))}
						</TableRow>
					</TableHead>
					<TableBody>
						{sortedMountains.map((mountain) => {
							const displayAscentCount = mountain.ascentCount ?? 1;

							return (
								<TableRow
									key={mountain.id}
									hover
									onClick={(): void => {
										setSelectedMountain(mountain);
									}}
									sx={{ cursor: "pointer" }}
								>
									<TableCell component="th" scope="row">
										{mountain.name}
									</TableCell>
									<TableCell align="right">{mountain.elevation.toLocaleString()}</TableCell>
									<TableCell align="center">{mountain.visitedDate}</TableCell>
									<TableCell align="right">{displayAscentCount}</TableCell>
								</TableRow>
							);
						})}
					</TableBody>
				</Table>
			</TableContainer>

			<Alert
				severity={"info"}
				sx={{
					width: "100%",
					alignItems: "center",
					py: 0.5,
					"& .MuiAlert-message": {
						width: "100%",
					},
					mt: 2,
				}}
			>
				<Typography variant="body2" sx={{ fontWeight: 500, lineHeight: 1.5 }}>
					今後、いくつかの山行記録の詳細ページを追加予定です。
				</Typography>
			</Alert>
		</Container>
	);
};

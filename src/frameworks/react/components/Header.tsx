import {
	AppBar,
	Box,
	Button,
	Drawer,
	IconButton,
	Link,
	List,
	ListItem,
	ListItemButton,
	ListItemText,
	Menu,
	MenuItem,
	Toolbar,
	Typography,
} from "@mui/material";
import { type JSX, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { HamburgerIcon, MoreVertIcon } from "./Icons";

export const Header = (): JSX.Element => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

	const toggleMobileMenu = (open: boolean) => (): void => {
		setIsMobileMenuOpen(open);
	};

	const handleOpenMenu = (event: React.MouseEvent<HTMLButtonElement>): void => {
		setAnchorEl(event.currentTarget);
	};

	const handleCloseMenu = (): void => {
		setAnchorEl(null);
	};

	const mainMenuItems = [
		{ label: "ゲーム", to: "/game" },
		{ label: "プログラミング", to: "/programming" },
		{ label: "登山", to: "/mountain" },
		{ label: "音楽", to: "/music" },
	];

	const subMenuItems = [
		{ label: "記事", to: "/articles" },
		{ label: "ニュース", to: "/news" },
	];

	// Combine all items for the mobile drawer navigation
	const allMenuItems = [...mainMenuItems, ...subMenuItems];

	return (
		<AppBar position="fixed">
			<Toolbar
				sx={{
					mx: { xs: 2, sm: 4, md: 16 },
				}}
			>
				<Typography variant="h6" sx={{ flexGrow: 1 }}>
					<Link component={RouterLink} to="/" color="inherit" underline="none">
						あさぴっぴポータル（開発中）
					</Link>
				</Typography>

				{/* Desktop Navigation Links */}
				<Box
					sx={{
						display: { xs: "none", sm: "flex" },
						alignItems: "center",
					}}
				>
					{/* Main Items */}
					{mainMenuItems.map((item) => (
						<Box key={item.to} display="flex" alignItems="center">
							<Button color="inherit" component={RouterLink} to={item.to}>
								{item.label}
							</Button>
							<Typography component="span" color="inherit" sx={{ opacity: 0.7, ml: 1 }}>
								/
							</Typography>
						</Box>
					))}

					{/* "More" Dropdown Menu Trigger */}
					<Box display="flex" alignItems="center">
						<Button
							color="inherit"
							aria-controls={anchorEl ? "more-menu" : undefined}
							aria-haspopup="true"
							aria-expanded={anchorEl ? "true" : undefined}
							onClick={handleOpenMenu}
						>
							<MoreVertIcon />
						</Button>
						<Menu id="more-menu" anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleCloseMenu}>
							{subMenuItems.map((item) => (
								<MenuItem key={item.to} component={RouterLink} to={item.to} onClick={handleCloseMenu}>
									{item.label}
								</MenuItem>
							))}
						</Menu>
					</Box>
				</Box>

				{/* Mobile Hamburger Button */}
				<IconButton
					color="inherit"
					aria-label="open drawer"
					edge="end"
					onClick={toggleMobileMenu(true)}
					sx={{ display: { sm: "none" } }}
				>
					<HamburgerIcon />
				</IconButton>

				{/* Mobile Menu Drawer */}
				<Drawer
					anchor="right"
					open={isMobileMenuOpen}
					onClose={toggleMobileMenu(false)}
					ModalProps={{
						keepMounted: true,
					}}
				>
					<Box
						sx={{ width: 250 }}
						role="presentation"
						onClick={toggleMobileMenu(false)}
						onKeyDown={toggleMobileMenu(false)}
					>
						<List>
							{allMenuItems.map((item) => (
								<ListItem key={item.to} disablePadding>
									<ListItemButton component={RouterLink} to={item.to}>
										<ListItemText primary={item.label} />
									</ListItemButton>
								</ListItem>
							))}
						</List>
					</Box>
				</Drawer>
			</Toolbar>
		</AppBar>
	);
};

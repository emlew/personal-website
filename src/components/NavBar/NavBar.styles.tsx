import { gradients, theme } from "@/styles";
import styled from "@emotion/styled";
import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export const StyledNavBar = styled(Box)({
	position: "sticky",
	top: 0,
	zIndex: theme.zIndex.appBar,
	width: "100%",
	background: gradients.forest,
	color: theme.palette.common.white,
});

export const StyledInner = styled(Box)({
	display: "flex",
	flexWrap: "wrap",
	alignItems: "center",
	justifyContent: "space-between",
	columnGap: "24px",
	rowGap: "8px",
	maxWidth: "1200px",
	margin: "0 auto",
	padding: "18px 32px",
	[theme.breakpoints.down("md")]: {
		padding: "14px 20px",
	},
});

export const StyledNameAndLogo = styled(RouterLink)({
	display: "flex",
	alignItems: "center",
	gap: "12px",
	color: "inherit",
	textDecoration: "none",
	"&:hover p": {
		textDecoration: "underline",
	},
	"&:focus-visible": {
		outline: `${theme.palette.secondary[600]} solid 2px`,
		outlineOffset: 3,
		borderRadius: 999,
	},
});

export const StyledImgWrapper = styled(Box)({
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	width: 44,
	height: 44,
	borderRadius: "50%",
	backgroundColor: theme.palette.common.white,
});

export const StyledImage = styled("img")({
	height: "22px",
});

export const StyledName = styled(Typography)({
	fontFamily: theme.typography.h1.fontFamily,
	fontSize: 22,
	fontWeight: 600,
	whiteSpace: "nowrap",
});

export const StyledLinks = styled(Box)({
	display: "flex",
	alignItems: "center",
	gap: "28px",
	fontSize: 16,
	// Text links only; the button below has its own border.
	"& a:not(.MuiButton-root)": {
		paddingBottom: 2,
		borderBottom: "2px solid transparent",
	},
	"& a.active": {
		borderBottomColor: theme.palette.secondary[600],
	},
});

/** Collapses to an icon-only circle on small screens. */
export const StyledButton = styled(Button)({
	[theme.breakpoints.down("sm")]: {
		minWidth: 48,
		width: 48,
		padding: 0,
	},
});

export const StyledButtonLabel = styled("span")({
	[theme.breakpoints.down("sm")]: {
		display: "none",
	},
});

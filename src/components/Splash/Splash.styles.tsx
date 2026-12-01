import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box } from "@mui/material";

const { primary, secondary, common } = theme.palette;
const displayFont = theme.typography.h1.fontFamily;
const archRadius = "200px 200px 28px 28px";
const mobile = theme.breakpoints.down("md");

/**
 * Two columns that wrap: text left, photo right. They stack on narrow
 * screens because of flex-wrap.
 */
export const StyledHero = styled(Box)({
	display: "flex",
	flexWrap: "wrap",
	alignItems: "center",
	gap: "64px",
	maxWidth: "1200px",
	margin: "0 auto",
	padding: "72px 32px 0",
	color: primary[800],
	[mobile]: {
		padding: "40px 20px 0",
	},
});

// ---- Text column ----

export const StyledText = styled(Box)({
	flex: "1 1 480px",
	minWidth: 0,
	display: "flex",
	flexDirection: "column",
	alignItems: "flex-start",
	gap: "22px",
});

const eyebrow = {
	fontWeight: 600,
	textTransform: "uppercase" as const,
	letterSpacing: "0.14em",
	color: secondary[700],
	margin: 0,
};

export const StyledEyebrow = styled("p")({
	...eyebrow,
	fontSize: 15,
});

export const StyledAccent = styled("span")({
	color: secondary[600],
});

export const StyledSquiggle = styled("svg")({
	display: "block",
	maxWidth: "100%",
	// 22px column gap minus 14px = the 8px gap under the name.
	marginTop: "-14px",
	stroke: primary[400],
});

export const StyledTagline = styled("p")({
	margin: 0,
	maxWidth: "30ch",
	fontFamily: displayFont,
	fontStyle: "italic",
	fontSize: 28,
	fontWeight: 400,
	lineHeight: 1.35,
	[mobile]: {
		fontSize: 22,
	},
});

export const StyledBody = styled("p")({
	margin: 0,
	maxWidth: "52ch",
	fontSize: 17,
	lineHeight: 1.65,
	color: primary[700],
});

export const StyledInterests = styled("ul")({
	display: "flex",
	flexWrap: "wrap",
	gap: "10px",
	margin: 0,
	padding: 0,
	listStyle: "none",
});

export const StyledInterest = styled("li")({
	display: "flex",
	alignItems: "center",
	gap: "8px",
	padding: "8px 14px",
	borderRadius: 999,
	backgroundColor: common.white,
	fontSize: 14,
	fontWeight: 500,
	transition: "background-color 150ms, color 150ms",
	"&:hover": {
		backgroundColor: primary[800],
		color: common.white,
	},
});

export const StyledActions = styled(Box)({
	display: "flex",
	flexWrap: "wrap",
	gap: "14px",
	marginTop: "8px",
});

export const StyledMedia = styled(Box)({
	flex: "1 1 380px",
	minWidth: 0,
	display: "flex",
	justifyContent: "center",
});

/** Positioning context for the arch, ring, photo and "Currently" card. */
export const StyledFrame = styled(Box)({
	position: "relative",
	width: "100%",
	maxWidth: "400px",
	padding: "0 0 40px 24px",
});

export const StyledArch = styled(Box)({
	position: "absolute",
	top: "28px",
	right: "-24px",
	width: "92%",
	height: "86%",
	borderRadius: archRadius,
	backgroundColor: primary[400],
	[mobile]: {
		right: "-12px",
	},
});

export const StyledRing = styled(Box)({
	position: "absolute",
	top: "-18px",
	left: 0,
	width: 86,
	height: 86,
	borderRadius: "50%",
	border: `2px dashed ${secondary[600]}`,
});

export const StyledPhoto = styled("img")({
	position: "relative",
	display: "block",
	width: "100%",
	aspectRatio: "36 / 47",
	objectFit: "cover",
	objectPosition: "center top",
	borderRadius: archRadius,
	border: `6px solid ${common.white}`,
});

export const StyledCurrently = styled(Box)({
	position: "absolute",
	left: "-36px",
	bottom: 0,
	width: "260px",
	display: "flex",
	flexDirection: "column",
	gap: "12px",
	padding: "16px 18px",
	borderRadius: 18,
	backgroundColor: common.white,
	boxShadow: "0 12px 30px rgba(52, 78, 65, 0.18)",
	fontSize: 13,
	color: primary[700],
	"& strong": {
		color: primary[800],
	},
	[mobile]: {
		left: 0,
	},
});

export const StyledCurrentlyLabel = styled("p")({
	...eyebrow,
	fontSize: 11,
});

export const StyledCurrentlyRow = styled(Box)({
	display: "flex",
	alignItems: "center",
	gap: "10px",
	"& svg": {
		flexShrink: 0,
		color: primary[800],
	},
});

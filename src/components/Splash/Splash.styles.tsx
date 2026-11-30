import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box } from "@mui/material";

export const StyledWrapper = styled(Box)({
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "center",
	gap: "64px",
	maxWidth: "1200px",
	margin: "0 auto",
	padding: "64px 80px",
	color: theme.palette.primary[800],
	[theme.breakpoints.down("md")]: {
		flexDirection: "column",
		gap: "32px",
		padding: "40px 24px",
		textAlign: "center",
	},
});

export const StyledImage = styled("img")({
	width: "clamp(220px, 30vw, 380px)",
	aspectRatio: "3 / 4",
	objectFit: "cover",
	flexShrink: 0,
	borderRadius: "200px",
	border: `${theme.palette.primary[300]} solid 6px`,
});

export const StyledBlurb = styled(Box)({
	display: "flex",
	flexDirection: "column",
	gap: "16px",
	width: "100%",
	maxWidth: "560px",
});

export const StyledActions = styled(Box)({
	display: "flex",
	flexWrap: "wrap",
	gap: "16px",
	marginTop: "8px",
	[theme.breakpoints.down("md")]: {
		justifyContent: "center",
	},
});

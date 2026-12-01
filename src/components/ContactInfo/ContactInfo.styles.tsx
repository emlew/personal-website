import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box } from "@mui/material";

const { primary, secondary, common } = theme.palette;

export const StyledWrapper = styled(Box)({
	display: "flex",
	flexWrap: "wrap",
	alignItems: "center",
	gap: "8px",
});

export const StyledLabel = styled("span")({
	marginRight: "4px",
	fontSize: 13,
	color: primary[700],
});

export const StyledPill = styled("a")({
	padding: "6px 12px",
	borderRadius: 999,
	border: `1px solid ${primary[300]}`,
	fontSize: 13,
	fontWeight: 500,
	color: primary[800],
	textDecoration: "none",
	transition: "background-color 150ms, color 150ms",
	"&:hover": {
		backgroundColor: primary[800],
		borderColor: primary[800],
		color: common.white,
	},
	"&:focus-visible": {
		outline: `2px solid ${secondary[600]}`,
		outlineOffset: 3,
	},
});

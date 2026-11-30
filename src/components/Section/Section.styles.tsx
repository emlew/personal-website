import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box } from "@mui/material";

/** Centered, max-width content column shared by the page sections. */
export const StyledSection = styled(Box)({
	display: "flex",
	flexDirection: "column",
	gap: "32px",
	width: "100%",
	maxWidth: "1200px",
	margin: "0 auto",
	padding: "64px 80px",
	[theme.breakpoints.down("md")]: {
		gap: "24px",
		padding: "40px 24px",
	},
});

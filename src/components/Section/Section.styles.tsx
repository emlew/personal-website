import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box } from "@mui/material";

/** Centered, max-width content column shared by the page sections. */
export const StyledSection = styled(Box)({
	display: "flex",
	flexDirection: "column",
	gap: "24px",
	width: "100%",
	maxWidth: "1200px",
	margin: "0 auto",
	padding: "40px 32px",
	[theme.breakpoints.down("md")]: {
		padding: "32px 20px",
	},
});

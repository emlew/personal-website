import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box } from "@mui/material";

export const StyledPeek = styled(Box)({
	display: "flex",
	flexDirection: "column",
	gap: "24px",
	// With Section's 40px top padding this puts the divider 88px below the hero.
	marginTop: "48px",
	paddingTop: "28px",
	borderTop: `1px solid ${theme.palette.primary[200]}`,
	color: theme.palette.primary[800],
});

export const StyledHeader = styled(Box)({
	display: "flex",
	flexWrap: "wrap",
	alignItems: "baseline",
	justifyContent: "space-between",
	gap: "8px 16px",
	"& a": {
		fontSize: 15,
		fontWeight: 600,
	},
});

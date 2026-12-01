import type { Components, Theme } from "@mui/material";

export const MuiButton: Components<Theme>["MuiButton"] = {
	defaultProps: {
		disableFocusRipple: true,
		disableTouchRipple: true,
		disableRipple: true,
	},
	styleOverrides: {
		root: ({ theme }) => ({
			textTransform: "none",
			borderRadius: 999,
			border: "transparent solid 2px",
			padding: "13px 26px",
			minHeight: 48,
			gap: 8,
			whiteSpace: "nowrap",
			boxShadow: "none",
			"&:focus-visible": {
				outline: `${theme.palette.secondary[600]} solid 2px`,
				outlineOffset: 3,
			},
			"&:disabled": {
				opacity: 0.38,
			},
		}),
	},
	variants: [
		{
			// Primary call to action: terracotta.
			props: { variant: "contained" },
			style: ({ theme }) => ({
				color: theme.palette.common.white,
				backgroundColor: theme.palette.secondary[600],
				"&:hover": {
					backgroundColor: theme.palette.secondary[700],
					boxShadow: "none",
				},
				"&:active": {
					backgroundColor: theme.palette.secondary[800],
				},
				"&:disabled": {
					color: theme.palette.common.white,
					backgroundColor: theme.palette.secondary[600],
				},
			}),
		},
		{
			// Secondary action: forest outline that fills on hover.
			props: { variant: "outlined" },
			style: ({ theme }) => ({
				color: theme.palette.primary[800],
				backgroundColor: "transparent",
				border: `${theme.palette.primary[800]} solid 2px`,
				"&:hover": {
					color: theme.palette.common.white,
					backgroundColor: theme.palette.primary[800],
					border: `${theme.palette.primary[800]} solid 2px`,
				},
			}),
		},
		{
			props: { variant: "text" },
			style: ({ theme }) => ({
				color: theme.palette.primary[700],
				backgroundColor: "transparent",
				"&:hover": {
					textDecoration: "underline",
					textDecorationThickness: 2,
					backgroundColor: "transparent",
				},
			}),
		},
	],
};

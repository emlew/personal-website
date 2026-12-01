import type { Components, Theme } from "@mui/material";

export const MuiLink: Components<Theme>["MuiLink"] = {
	defaultProps: {
		underline: "none",
	},

	styleOverrides: {
		root: ({ theme }) => ({
			color: "inherit",
			"&:focus-visible": {
				outline: `${theme.palette.secondary[600]} solid 2px`,
				outlineOffset: 3,
				borderRadius: 2,
			},
		}),
	},
};

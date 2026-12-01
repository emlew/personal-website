import type { BreakpointsOptions } from "@mui/material";

/**
 * Screen-width breakpoints, used as theme.breakpoints.down("md") etc.
 *
 * md is 768px (MUI's default is 900px): the hero redesign switches to its
 * mobile sizes and spacing below tablet width. The rest are MUI defaults.
 */
export const breakpoints: BreakpointsOptions = {
	values: {
		xs: 0,
		sm: 600,
		md: 768,
		lg: 1200,
		xl: 1536,
	},
};

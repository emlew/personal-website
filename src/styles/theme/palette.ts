import { PaletteOptions } from "@mui/material";

/**
 * Use shade 600 or darker behind white text to keep contrast readable.
 */
export const colors = {
	black: "#1B2721",
	white: "#F7F6F2",
	stone: "#DAD7CD",

	primary50: "#F0F2EB",
	primary100: "#DDE3D2",
	primary200: "#C3CDB0",
	primary300: "#A3B18A", // sage
	primary400: "#7E9970",
	primary500: "#588157", // fern
	primary600: "#4A6E4C",
	primary700: "#3A5A40", // hunter
	primary800: "#344E41", // forest
	primary900: "#263A30",

	secondary50: "#FCF6F3",
	secondary100: "#F8EAE3",
	secondary200: "#F0D2C4",
	secondary300: "#E5B39C",
	secondary400: "#D98F6E",
	secondary500: "#C8704B",
	secondary600: "#B05A37", // terracotta
	secondary700: "#8E472B",
	secondary800: "#6B3521",
	secondary900: "#482416",
};

export const gradients = {
	forest: `linear-gradient(${colors.primary700}, ${colors.primary800})`,
	terracotta: `linear-gradient(${colors.secondary500}, ${colors.secondary600})`,
};

export const palette: PaletteOptions = {
	common: {
		black: colors.black,
		white: colors.white,
	},
	background: { default: colors.stone, paper: colors.white },
	text: {
		primary: colors.primary800,
		secondary: colors.primary600,
	},
	divider: colors.primary300,
	primary: {
		main: colors.primary500,
		light: colors.primary300,
		dark: colors.primary700,
		contrastText: colors.white,
		"900": colors.primary900,
		"800": colors.primary800,
		"700": colors.primary700,
		"600": colors.primary600,
		"500": colors.primary500,
		"400": colors.primary400,
		"300": colors.primary300,
		"200": colors.primary200,
		"100": colors.primary100,
		"50": colors.primary50,
	},
	secondary: {
		main: colors.secondary600,
		light: colors.secondary400,
		dark: colors.secondary700,
		contrastText: colors.white,
		"900": colors.secondary900,
		"800": colors.secondary800,
		"700": colors.secondary700,
		"600": colors.secondary600,
		"500": colors.secondary500,
		"400": colors.secondary400,
		"300": colors.secondary300,
		"200": colors.secondary200,
		"100": colors.secondary100,
		"50": colors.secondary50,
	},
};

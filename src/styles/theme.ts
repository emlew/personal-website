import { MuiLink, MuiButton } from "./MuiComponentDefaults";
import { breakpoints } from "./theme/breakpoints";
import { palette } from "./theme/palette";
import { createTheme } from "@mui/material/styles";

const displayFont = '"Fraunces", Georgia, serif';
const bodyFont = '"Inter", system-ui, -apple-system, sans-serif';

const theme = createTheme({
	palette,
	breakpoints,
	typography: {
		fontFamily: bodyFont,
		h1: {
			fontFamily: displayFont,
			fontSize: "clamp(52px, 12vw, 88px)",
			fontWeight: 600,
			lineHeight: 1,
			letterSpacing: "-0.02em",
		},
		h2: { fontFamily: displayFont, fontSize: 32, fontWeight: 600 },
		h3: { fontFamily: displayFont, fontSize: 20, fontWeight: 600 },
		h4: { fontFamily: displayFont, fontWeight: 600 },
		h5: { fontFamily: displayFont, fontWeight: 600 },
		h6: { fontFamily: displayFont, fontWeight: 600 },
		body1: { fontSize: 17, lineHeight: 1.65 },
		button: { fontSize: 16, fontWeight: 600 },
	},
	components: {
		MuiCssBaseline: {
			styleOverrides: {
				// Stop the macOS/iOS "rubber band" bounce so the sticky nav bar
				// stays put when scrolling past the top or bottom of the page.
				"html, body": {
					overscrollBehavior: "none",
				},
			},
		},
		MuiLink,
		MuiButton,
	},
});

export default theme;

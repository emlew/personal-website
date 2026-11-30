import { MuiLink, MuiButton, MuiCard } from "./MuiComponentDefaults";
import { palette } from "./theme/palette";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette,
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
    MuiCard,
  },
});

export default theme;

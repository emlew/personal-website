import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box, Link } from "@mui/material";

/** Vertical column beside the hero photo; a row once the hero stacks. */
export const StyledWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  // Sit closer to the photo than the hero's 64px column gap.
  marginRight: "-40px",
  [theme.breakpoints.down("md")]: {
    flexDirection: "row",
    justifyContent: "center",
    marginRight: 0,
    order: 1,
  },
});

export const StyledLink = styled(Link)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 48,
  height: 48,
  borderRadius: "50%",
  backgroundColor: theme.palette.primary[800],
  transition: "background-color 150ms ease-in-out",
  "&:hover": {
    backgroundColor: theme.palette.secondary[600],
  },
  "&:focus-visible": {
    outline: `${theme.palette.secondary[500]} solid 3px`,
    outlineOffset: 2,
  },
});

export const StyledLogo = styled("img")({
  width: 24,
  height: 24,
});

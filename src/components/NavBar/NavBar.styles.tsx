import { gradients, theme } from "@/styles";
import styled from "@emotion/styled";
import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export const StyledNavBar = styled(Box)({
  position: "sticky",
  top: 0,
  zIndex: theme.zIndex.appBar,
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "16px",
  width: "100%",
  height: "72px",
  background: gradients.forest,
  color: theme.palette.common.white,
  padding: "0px 80px",
  [theme.breakpoints.down("md")]: {
    padding: "0px 24px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "0px 16px",
  },
});

export const StyledImage = styled("img")({
  height: "24px",
});

export const StyledNameAndLogo = styled(RouterLink)({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: "8px",
  color: "inherit",
  textDecoration: "none",
  "&:hover p, &:focus-visible p": {
    textDecoration: "underline",
  },
});

export const StyledImgWrapper = styled(Box)({
  borderRadius: 24,
  border: `${theme.palette.common.white} solid 2px`,
  backgroundColor: theme.palette.common.white,
  padding: "10px",
  height: 48,
});

export const StyledName = styled(Typography)({
  letterSpacing: 0.2,
  fontWeight: 600,
  margin: 0,
  whiteSpace: "nowrap",
});

export const StyledLinks = styled(Box)({
  display: "flex",
  flexDirection: "row",
  gap: "40px",
  alignItems: "center",
  [theme.breakpoints.down("md")]: {
    gap: "24px",
  },
  [theme.breakpoints.down("sm")]: {
    gap: "16px",
  },
});

/** Collapses to an icon-only circle on small screens. */
export const StyledButton = styled(Button)({
  gap: "8px",
  [theme.breakpoints.down("sm")]: {
    minWidth: 48,
    width: 48,
    padding: 0,
  },
});

export const StyledButtonLabel = styled("span")({
  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
});

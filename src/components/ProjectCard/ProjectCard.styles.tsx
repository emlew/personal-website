import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box, Card, Typography } from "@mui/material";

/** Responsive grid for project cards: 1–3 columns depending on width. */
export const ProjectGrid = styled(Box)({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "24px",
});

// Cast keeps MUI's polymorphic `component` prop, which emotion's styled() drops.
export const StyledCard = styled(Card)({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  padding: "24px",
  borderRadius: "28px",
  textDecoration: "none",
  transition: "box-shadow 150ms ease-in-out",
  "&:hover, &:focus-visible": {
    outline: "none",
    boxShadow: `${theme.palette.secondary[500]} 0px 0px 0px 3px`,
  },
}) as typeof Card;

export const StyledHeader = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "12px",
});

export const StyledIcon = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: 48,
  height: 48,
  borderRadius: "50%",
  backgroundColor: theme.palette.primary[600],
  "& svg": {
    width: 26,
    height: 26,
  },
});

export const StyledTitle = styled(Typography)({
  flexGrow: 1,
  fontWeight: 600,
  lineHeight: 1.2,
}) as typeof Typography;

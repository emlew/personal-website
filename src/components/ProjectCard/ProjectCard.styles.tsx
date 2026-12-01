import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box } from "@mui/material";

const { primary, secondary, common } = theme.palette;

/** Responsive grid for project cards; columns fill the available width. */
export const ProjectGrid = styled(Box)({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "24px",
});

export const StyledCard = styled("a")({
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  padding: "14px",
  borderRadius: 20,
  backgroundColor: common.white,
  color: primary[800],
  textDecoration: "none",
  transition: "box-shadow 150ms, transform 150ms",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 12px 30px rgba(52, 78, 65, 0.18)",
  },
  "&:focus-visible": {
    outline: `2px solid ${secondary[600]}`,
    outlineOffset: 3,
  },
});

export const StyledThumb = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: 120,
  borderRadius: 12,
  backgroundColor: primary[300],
  color: primary[800],
  "& svg": {
    width: 48,
    height: 48,
  },
});

export const StyledBody = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  padding: "0 6px 6px",
});

export const StyledDescription = styled("p")({
  margin: 0,
  fontSize: 15,
  lineHeight: 1.55,
  color: primary[700],
});

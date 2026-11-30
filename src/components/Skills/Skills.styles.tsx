import { theme } from "@/styles";
import styled from "@emotion/styled";
import { Box, Chip } from "@mui/material";
import waves from "@/assets/waves.svg";

export const StyledWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
  width: "100%",
  padding: "40px 24px",
  color: theme.palette.common.white,
  backgroundColor: theme.palette.primary[900],
  backgroundImage: `url(${waves})`,
  backgroundSize: "cover",
});

export const StyledSkills = styled(Box)({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "12px",
  maxWidth: "800px",
});

export const StyledChip = styled(Chip)({
  height: 36,
  padding: "0 8px",
  fontSize: 15,
  fontWeight: 600,
  color: theme.palette.primary[800],
  backgroundColor: theme.palette.common.white,
});

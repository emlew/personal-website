import styled from "@emotion/styled";
import { Box } from "@mui/material";

export const StyledHeader = styled(Box)({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-end",
  justifyContent: "space-between",
  gap: "16px",
});

export const StyledIntro = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  maxWidth: "560px",
});

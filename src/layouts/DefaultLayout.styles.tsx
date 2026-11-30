import styled from "@emotion/styled";
import { Box } from "@mui/material";

export const StyledWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
});

export const MainContent = styled(Box)({
  flexGrow: 1,
});

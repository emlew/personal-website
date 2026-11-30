import { Components, Theme } from "@mui/material";
import { gradients } from "../theme/palette";

export const MuiCard: Components<Theme>["MuiCard"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      color: theme.palette.common.white,
      background: gradients.forest,
      borderRadius: "48px",
      padding: "24px 56px",
    }),
  },
  variants: [
    {
      props: { variant: "outlined" },
      style: ({ theme }) => ({
        color: theme.palette.primary[800],
        background: "none",
        backgroundColor: theme.palette.common.white,
        border: `${theme.palette.primary[300]} solid 2px`,
        boxShadow: "none",
      }),
    },
  ],
};

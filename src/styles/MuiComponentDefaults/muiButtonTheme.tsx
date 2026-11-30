import { Components, Theme } from "@mui/material";

export const MuiButton: Components<Theme>["MuiButton"] = {
  defaultProps: {
    disableFocusRipple: true,
    disableTouchRipple: true,
    disableRipple: true,
  },
  styleOverrides: {
    root: ({ theme }) => ({
      textTransform: "none",
      borderRadius: 24,
      border: "transparent solid 2px",
      letterSpacing: 0.2,
      fontWeight: 600,
      padding: "10px 22px",
      height: 48,
      margin: 0,
      gap: 8,
      whiteSpace: "nowrap",
      boxShadow: "none",
      "&:focus-visible": {
        textDecoration: "underline",
        textUnderlineOffset: 2,
        textDecorationThickness: 2,
        boxShadow: `${theme.palette.primary[500]} 0px 0px 0px 2px`,
        border: `${theme.palette.common.white} solid 2px`,
      },
      "&:disabled": {
        opacity: 0.38,
      },
    }),
  },
  variants: [
    {
      // Primary call to action: terracotta.
      props: { variant: "contained" },
      style: ({ theme }) => ({
        color: theme.palette.common.white,
        backgroundColor: theme.palette.secondary[600],
        "&:hover": {
          backgroundColor: theme.palette.secondary[700],
          boxShadow: "none",
        },
        "&:active": {
          backgroundColor: theme.palette.secondary[800],
        },
        "&:disabled": {
          color: theme.palette.common.white,
          backgroundColor: theme.palette.secondary[600],
        },
      }),
    },
    {
      // Secondary action: forest-green outline.
      props: { variant: "outlined" },
      style: ({ theme }) => ({
        color: theme.palette.primary[800],
        backgroundColor: "transparent",
        border: `${theme.palette.primary[800]} solid 2px`,
        "&:hover": {
          backgroundColor: theme.palette.primary[100],
          border: `${theme.palette.primary[800]} solid 2px`,
        },
        "&:active": {
          backgroundColor: theme.palette.primary[200],
        },
      }),
    },
    {
      props: { variant: "text" },
      style: ({ theme }) => ({
        color: theme.palette.primary[700],
        backgroundColor: "transparent",
        "&:hover": {
          textDecoration: "underline",
          textDecorationThickness: 2,
          backgroundColor: "transparent",
        },
        "&:active": {
          backgroundColor: theme.palette.primary[100],
        },
      }),
    },
  ],
};

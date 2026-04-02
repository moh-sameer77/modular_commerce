import {
  alpha,
  createTheme,
  darken,
  lighten,
  responsiveFontSizes,
  type Theme,
} from "@mui/material/styles";

import type { AppLocale, StoreTheme } from "@modular-commerce/types";

const fallbackStoreTheme: StoreTheme = {
  fontStacks: {
    body: 'Inter, "IBM Plex Sans Arabic", system-ui, sans-serif',
    display: 'Fraunces, "IBM Plex Sans Arabic", system-ui, sans-serif',
  },
  name: "Amber Dusk",
  palette: {
    accent: "#d97706",
    accentSoft: "#fff1d6",
    border: "#e9dcc7",
    canvas: "#fffaf3",
    foreground: "#1f1a14",
    muted: "#706458",
  },
  radius: "1.5rem",
};

export type CommerceThemeMode = "admin" | "storefront";

export function createCommerceTheme(
  mode: CommerceThemeMode,
  locale: AppLocale,
  storeTheme: StoreTheme = fallbackStoreTheme,
): Theme {
  const isStorefront = mode === "storefront";
  const direction = locale === "ar" ? "rtl" : "ltr";
  const primary = storeTheme.palette.accent;
  const secondary = isStorefront
    ? darken(storeTheme.palette.accent, 0.12)
    : darken(storeTheme.palette.accent, 0.08);
  const textPrimary = storeTheme.palette.foreground;
  const textSecondary = storeTheme.palette.muted;
  const divider = storeTheme.palette.border;
  const backgroundDefault = storeTheme.palette.canvas;
  const backgroundPaper = lighten(storeTheme.palette.canvas, isStorefront ? 0.03 : 0.08);
  const success = darken(storeTheme.palette.accent, 0.24);
  const error = "#e5394b";

  let theme = createTheme({
    components: {
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            alignItems: "center",
            padding: "10px 16px",
            fontSize: "0.9rem",
            fontWeight: 500,
          },
          icon: {
            padding: "4px 0",
            marginRight: 10,
            opacity: 1,
          },
          standardError: {
            backgroundColor: alpha(error, 0.08),
            color: error,
            border: `1px solid ${alpha(error, 0.18)}`,
          },
          standardSuccess: {
            backgroundColor: alpha(success, 0.08),
            color: success,
            border: `1px solid ${alpha(success, 0.18)}`,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backdropFilter: "blur(18px)",
            backgroundColor: isStorefront
              ? alpha(backgroundPaper, 0.9)
              : alpha(lighten(backgroundPaper, 0.02), 0.82),
            borderBottom: `1px solid ${alpha(divider, 0.8)}`,
            boxShadow: "none",
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          contained: {
            boxShadow: isStorefront
              ? `0 18px 38px ${alpha(primary, 0.18)}`
              : `0 18px 40px ${alpha(primary, 0.2)}`,
            "&:hover": {
              boxShadow: isStorefront
                ? `0 22px 46px ${alpha(primary, 0.24)}`
                : `0 22px 48px ${alpha(primary, 0.28)}`,
              transform: "translateY(-1px)",
            },
            "&:active": {
              transform: "translateY(0)",
            },
          },
          outlined: {
            borderWidth: 1.5,
            "&:hover": {
              borderWidth: 1.5,
              backgroundColor: alpha(primary, isStorefront ? 0.06 : 0.04),
            },
          },
          root: {
            borderRadius: isStorefront ? 999 : 14,
            fontWeight: 700,
            minHeight: 44,
            paddingInline: 20,
            textTransform: "none",
            transition: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
            position: "relative" as const,
          },
          sizeLarge: {
            minHeight: 52,
            paddingInline: 28,
            fontSize: "1rem",
            borderRadius: isStorefront ? 999 : 16,
          },
          sizeSmall: {
            minHeight: 36,
            paddingInline: 14,
            fontSize: "0.85rem",
            borderRadius: isStorefront ? 999 : 12,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: isStorefront
              ? alpha(backgroundPaper, 0.94)
              : alpha(lighten(backgroundPaper, 0.04), 0.92),
            backdropFilter: "blur(20px)",
            backgroundImage: "none",
            border: `1px solid ${alpha(divider, 0.7)}`,
            borderRadius: 24,
            transition:
              "transform 220ms cubic-bezier(0.4,0,0.2,1), box-shadow 220ms cubic-bezier(0.4,0,0.2,1), border-color 220ms ease",
            boxShadow: isStorefront
              ? "0 10px 32px rgba(64, 78, 57, 0.08)"
              : "0 8px 28px rgba(33, 76, 156, 0.08)",
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            fontWeight: 700,
            height: 30,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            fontSize: "0.7rem",
          },
          sizeSmall: {
            height: 26,
            fontSize: "0.65rem",
          },
        },
      },
      MuiContainer: {
        defaultProps: {
          maxWidth: "xl",
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          ":root": {
            colorScheme: "light",
          },
          "*": {
            boxSizing: "border-box",
          },
          a: {
            color: "inherit",
            textDecoration: "none",
          },
          body: {
            background: isStorefront
              ? `radial-gradient(circle at top left, ${alpha(storeTheme.palette.accentSoft, 0.38)}, transparent 30%), radial-gradient(circle at top right, ${alpha(primary, 0.1)}, transparent 24%), linear-gradient(180deg, ${lighten(backgroundDefault, 0.03)} 0%, ${backgroundDefault} 56%, ${darken(backgroundDefault, 0.04)} 100%)`
              : `radial-gradient(circle at top left, ${alpha(primary, 0.16)}, transparent 28%), radial-gradient(circle at top right, ${alpha(storeTheme.palette.accentSoft, 0.34)}, transparent 22%), linear-gradient(180deg, ${lighten(backgroundDefault, 0.06)} 0%, ${lighten(backgroundDefault, 0.02)} 54%, ${backgroundDefault} 100%)`,
            color: textPrimary,
            margin: 0,
            minHeight: "100vh",
          },
          html: {
            backgroundColor: backgroundDefault,
            scrollBehavior: "smooth",
          },
          "::selection": {
            backgroundColor: alpha(primary, 0.15),
            color: textPrimary,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            border: isStorefront
              ? `1px solid ${alpha(divider, 0.72)}`
              : undefined,
            borderRadius: isStorefront ? 36 : 24,
            boxShadow: isStorefront
              ? "0 28px 70px rgba(82, 96, 74, 0.16)"
              : "0 24px 80px rgba(0,0,0,0.12)",
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: alpha(divider, 0.7),
          },
        },
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: {
            fontSize: "0.78rem",
            fontWeight: 500,
            marginTop: 6,
            "&.Mui-error": {
              color: error,
              animation: "fadeInUp 200ms ease",
            },
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            height: 6,
            backgroundColor: alpha(divider, 0.4),
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            minHeight: 46,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          input: {
            paddingBlock: 14,
            paddingInline: 16,
          },
          root: {
            backgroundColor: isStorefront
              ? alpha(lighten(backgroundPaper, 0.01), 0.96)
              : alpha(lighten(backgroundPaper, 0.06), 0.94),
            borderRadius: isStorefront ? 24 : 14,
            transition: "box-shadow 200ms ease, border-color 200ms ease",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: alpha(divider, 0.8),
              borderWidth: 1.5,
              transition: "border-color 200ms ease",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: alpha(primary, 0.4),
            },
            "&.Mui-focused": {
              boxShadow: `0 0 0 3px ${alpha(primary, 0.1)}`,
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: primary,
              borderWidth: 1.5,
            },
            "&.Mui-error .MuiOutlinedInput-notchedOutline": {
              borderColor: error,
            },
            "&.Mui-error.Mui-focused": {
              boxShadow: `0 0 0 3px ${alpha(error, 0.1)}`,
            },
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            fontSize: "0.95rem",
            fontWeight: 500,
            "&.Mui-focused": {
              color: primary,
              fontWeight: 600,
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          rounded: {
            borderRadius: isStorefront ? 32 : 24,
          },
          root: {
            backgroundColor: isStorefront
              ? alpha(backgroundPaper, 0.94)
              : undefined,
            border: isStorefront
              ? `1px solid ${alpha(divider, 0.66)}`
              : undefined,
            backgroundImage: "none",
          },
        },
      },
      MuiCheckbox: {
        styleOverrides: {
          root: {
            color: alpha(divider, 1),
            "&.Mui-checked": {
              color: primary,
            },
          },
        },
      },
      MuiRadio: {
        styleOverrides: {
          root: {
            color: alpha(divider, 1),
            "&.Mui-checked": {
              color: primary,
            },
          },
        },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundColor: alpha(divider, 0.35),
          },
          rounded: {
            borderRadius: 16,
          },
        },
      },
      MuiSnackbar: {
        styleOverrides: {
          root: {
            "& .MuiSnackbarContent-root": {
              borderRadius: 16,
              minWidth: 320,
              boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
            },
          },
        },
      },
      MuiStepConnector: {
        styleOverrides: {
          line: {
            borderColor: alpha(divider, 0.9),
            borderTopWidth: 1.5,
          },
        },
      },
      MuiStepLabel: {
        styleOverrides: {
          label: {
            fontSize: "0.82rem",
            fontWeight: 600,
          },
        },
      },
      MuiStack: {
        defaultProps: {
          useFlexGap: true,
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            borderRadius: isStorefront ? 999 : 14,
            fontSize: "0.88rem",
            fontWeight: 600,
            minHeight: isStorefront ? 42 : 48,
            textTransform: "none",
            transition:
              "background-color 180ms ease, color 180ms ease, box-shadow 180ms ease",
            "&.Mui-selected": {
              backgroundColor: isStorefront
                ? alpha(primary, 0.1)
                : alpha(primary, 0.08),
              boxShadow: isStorefront
                ? `0 10px 24px ${alpha(primary, 0.08)}`
                : "none",
            },
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: {
            display: isStorefront ? "none" : undefined,
          },
          root: isStorefront
            ? {
                backgroundColor: alpha(divider, 0.28),
                borderRadius: 999,
                padding: 4,
              }
            : undefined,
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: alpha(divider, 0.82),
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: textPrimary,
            borderRadius: 10,
            fontSize: "0.8rem",
            fontWeight: 500,
            padding: "6px 12px",
          },
        },
      },
    },
    cssVariables: true,
    direction,
    palette: {
      background: {
        default: backgroundDefault,
        paper: backgroundPaper,
      },
      divider: alpha(divider, 0.82),
      error: {
        main: error,
      },
      mode: "light",
      primary: {
        main: primary,
      },
      secondary: {
        main: secondary,
      },
      success: {
        main: success,
      },
      text: {
        primary: textPrimary,
        secondary: textSecondary,
      },
      warning: {
        main: "#f59e0b",
      },
    },
    shape: {
      borderRadius: 20,
    },
    spacing: 8,
    typography: {
      body1: {
        fontSize: "0.95rem",
        lineHeight: 1.7,
      },
      body2: {
        fontSize: "0.88rem",
        lineHeight: 1.65,
      },
      fontFamily: storeTheme.fontStacks.body,
      h1: {
        fontFamily: storeTheme.fontStacks.display,
        fontWeight: 700,
        letterSpacing: "-0.04em",
        lineHeight: 1.05,
      },
      h2: {
        fontFamily: storeTheme.fontStacks.display,
        fontWeight: 700,
        letterSpacing: "-0.03em",
        lineHeight: 1.1,
      },
      h3: {
        fontFamily: storeTheme.fontStacks.display,
        fontWeight: 650,
        letterSpacing: "-0.025em",
      },
      h4: {
        fontFamily: storeTheme.fontStacks.display,
        fontWeight: 650,
        letterSpacing: "-0.02em",
      },
      h5: {
        fontFamily: storeTheme.fontStacks.display,
        fontWeight: 600,
        letterSpacing: "-0.015em",
      },
      h6: {
        fontWeight: 650,
        letterSpacing: "-0.01em",
        lineHeight: 1.35,
      },
      overline: {
        color: textSecondary,
        fontSize: "0.7rem",
        fontWeight: 700,
        letterSpacing: "0.14em",
      },
      subtitle1: {
        color: textSecondary,
        fontSize: "0.95rem",
        lineHeight: 1.6,
      },
      subtitle2: {
        color: textSecondary,
        fontSize: "0.88rem",
        fontWeight: 600,
        lineHeight: 1.55,
      },
    },
  });

  theme = responsiveFontSizes(theme, { factor: 2.2 });

  return theme;
}

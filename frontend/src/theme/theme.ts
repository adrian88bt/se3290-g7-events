'use client';

import { createTheme } from '@mui/material/styles';

// ISU brand palette. Rules from the brand guide:
// - Gold must never touch black, and no text color passes on bright gold, so gold is an accent only
//   (borders, underlines, focus rings). Use darkGold + white when a gold-family element needs text.
// - Never tint cardinal toward pink; to improve contrast, change the pairing instead.
export const ISU = {
  cardinal: '#C8102E',
  darkCardinal: '#7C2529',
  gold: '#F1BE48',
  darkGold: '#8B5B29',
  brown: '#524727',
  blue: '#006BA6',
  teal: '#003D4C',
  olive: '#6B7A1F',
  grey: '#707372',
  // Neutral surfaces taken from the Prototype II Figma frames.
  sand: '#EEEDE7',
  line: '#D9D7CF',
  ink: '#222222',
  muted: '#555555',
} as const;

const serif = 'var(--font-serif), Georgia, "Times New Roman", serif';

export const theme = createTheme({
  palette: {
    primary: { main: ISU.cardinal, dark: ISU.darkCardinal, contrastText: '#FFFFFF' },
    secondary: { main: ISU.blue, contrastText: '#FFFFFF' },
    text: { primary: ISU.ink, secondary: ISU.muted },
    background: { default: '#FFFFFF' },
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
    h1: { fontFamily: serif, fontWeight: 700, fontSize: '2.25rem', lineHeight: 1.2 },
    h2: { fontFamily: serif, fontWeight: 700, fontSize: '1.6rem', lineHeight: 1.25 },
    h3: { fontFamily: serif, fontWeight: 700, fontSize: '1.25rem', lineHeight: 1.3 },
    h4: { fontFamily: serif, fontWeight: 700, fontSize: '1.1rem' },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      // Solid cardinal border (MUI's default 50% alpha would tint cardinal toward pink).
      styleOverrides: { outlined: { borderWidth: 2, '&:hover': { borderWidth: 2 } }, outlinedPrimary: { borderColor: ISU.cardinal, '&:hover': { borderColor: ISU.darkCardinal } } },
    },
    MuiPaper: { defaultProps: { elevation: 0 } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiLink: { defaultProps: { underline: 'hover' }, styleOverrides: { root: { fontWeight: 700 } } },
    MuiTextField: { defaultProps: { size: 'small', fullWidth: true } },
    // Visible focus ring in ISU gold (non-text accent, 3:1 against white and cardinal).
    MuiButtonBase: {
      styleOverrides: { root: { '&.Mui-focusVisible': { outline: `3px solid ${ISU.gold}`, outlineOffset: 2 } } },
    },
  },
});

'use client';

import { createTheme } from '@mui/material/styles';

// ISU brand palette. Rules from the brand guide:
// - Gold must never touch black, and no text color passes on bright gold, so gold is an accent only
//   (borders, underlines, focus rings). Use darkGold + white when a gold-family element needs text.
// - Never tint cardinal toward pink; to improve contrast, change the pairing instead.
export const ISU = {
  cardinal: '#C8102E',
  gold: '#F1BE48',
  darkGold: '#8B5B29',
  brown: '#524727',
  blue: '#006BA6',
  grey: '#707372',
} as const;

export const theme = createTheme({
  palette: {
    primary: { main: ISU.cardinal, contrastText: '#FFFFFF' },
    secondary: { main: ISU.blue, contrastText: '#FFFFFF' },
  },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
  },
});

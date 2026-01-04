'use client';

import { createTheme } from '@mui/material/styles';
import { colors } from './colors';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: colors.primary,
    secondary: colors.secondary,
    background: colors.background,
    text: colors.text,
    info: {
      main: colors.primary.main,
    },
  },
  typography: {
    fontFamily: 'var(--font-inter)',
  },
});

export default theme;

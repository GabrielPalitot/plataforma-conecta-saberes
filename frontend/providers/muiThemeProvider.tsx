'use client';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useAccessibility, AccessibilityProvider } from '@/features/accessibility/context/AccessibilityContext';
import { colors } from '@/common/colors';
import { useMemo } from 'react';

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { mode, fontSizeLevel, isInitialized } = useAccessibility();

  const theme = useMemo(() => {
    let fontSize = 14;
    if (fontSizeLevel === 'small') fontSize = 12;
    if (fontSizeLevel === 'large') fontSize = 16;

    return createTheme({
      typography: {
        fontFamily: 'var(--font-inter)',
        fontSize: fontSize,
      },
      palette: {
        mode: mode,
        primary: colors.primary,
        secondary: colors.secondary,
        ...(mode === 'light'
          ? {
            background: {
              default: colors.background.default,
              paper: colors.background.paper,
            },
            text: colors.text,
          }
          : {
            background: {
              default: '#121212',
              paper: '#1E1E1E',
            },
            text: {
              primary: '#ffffff',
              secondary: '#b0b0b0',
            },
          }),
      },
      components: {
        MuiCard: {
          styleOverrides: {
            root: {
              backgroundImage: 'none',
            },
          },
        },
        MuiAppBar: {
          styleOverrides: {
            root: {
              backgroundColor: mode === 'dark' ? '#1E1E1E' : '#ffffff',
              color: mode === 'dark' ? '#ffffff' : '#212121',
            }
          }
        }
      },
    });
  }, [mode, fontSizeLevel]);



  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export function MuiThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <AccessibilityProvider>
      <ThemeWrapper>{children}</ThemeWrapper>
    </AccessibilityProvider>
  );
}
'use client';

import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0a0c16',
      paper: 'rgba(18, 16, 33, 0.8)',
    },
    primary: {
      main: '#87a5fb',
    },
    secondary: {
      main: '#d8b4e2',
    },
    text: {
      primary: '#f8f9fc',
      secondary: 'rgba(248, 249, 252, 0.6)',
    },
  },
  typography: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '9999px',
          letterSpacing: '0.01em',
        },
      },
    },
  },
});

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="data-theme" defaultTheme="dark">
      <MuiThemeProvider theme={darkTheme}>
        {children}
      </MuiThemeProvider>
    </NextThemesProvider>
  );
}
